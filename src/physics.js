import * as THREE from 'three';

const SEGMENTS = 28;
const RADIAL = 5;

/**
 * Creates a zero-allocation dynamic 3D thread tube mesh between a finger
 * anchor and a card eyelet, supporting catenary sag, tension stretch, and
 * standing-wave pluck vibration.
 */
export function createThreadMesh(material) {
  const ringCount = SEGMENTS + 1;
  const vertCount = ringCount * RADIAL;
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const indices = [];

  for (let i = 0; i < SEGMENTS; i++) {
    for (let j = 0; j < RADIAL; j++) {
      const nextJ = (j + 1) % RADIAL;
      const a = i * RADIAL + j;
      const b = (i + 1) * RADIAL + j;
      const c = (i + 1) * RADIAL + nextJ;
      const d = i * RADIAL + nextJ;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setIndex(indices);

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;

  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const ctrl = new THREE.Vector3();
  const pt = new THREE.Vector3();
  const prevPt = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const upHint = new THREE.Vector3(0, 0, 1);
  const sideA = new THREE.Vector3();
  const sideB = new THREE.Vector3();

  function update(startWorld, endWorld, sag, tension, vibAmp, vibTime, radius) {
    p0.copy(startWorld);
    p1.copy(endWorld);

    // Midpoint control point: gravity sag reduced by string tension
    ctrl.copy(p0).lerp(p1, 0.5);
    const effectiveSag = sag * Math.max(0.04, 1 - tension * 0.92);
    ctrl.y -= effectiveSag;

    // Slight forward bow when plucked
    ctrl.z += tension * 0.08;

    const posAttr = geometry.attributes.position;
    const normAttr = geometry.attributes.normal;

    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      const inv = 1 - u;

      // Quadratic Bezier point
      pt.set(
        inv * inv * p0.x + 2 * inv * u * ctrl.x + u * u * p1.x,
        inv * inv * p0.y + 2 * inv * u * ctrl.y + u * u * p1.y,
        inv * inv * p0.z + 2 * inv * u * ctrl.z + u * u * p1.z
      );

      // Transverse harmonic standing-wave vibration during pluck/release
      if (vibAmp > 0.0005) {
        const envelope = Math.sin(Math.PI * u);
        const wave = Math.sin(vibTime * 42.0 - u * 1.4) * vibAmp * envelope;
        const wave2 = Math.cos(vibTime * 68.0) * vibAmp * 0.35 * Math.sin(Math.PI * 2 * u);
        pt.x += wave;
        pt.z += wave2;
      }

      if (i === 0) {
        tangent.subVectors(ctrl, p0).normalize();
      } else {
        tangent.subVectors(pt, prevPt).normalize();
      }
      prevPt.copy(pt);

      // Orthonormal frame around tangent
      sideA.crossVectors(tangent, upHint);
      if (sideA.lengthSq() < 1e-5) sideA.set(1, 0, 0);
      sideA.normalize();
      sideB.crossVectors(tangent, sideA).normalize();

      // Subtle taper thicker near finger & eyelet, slender in middle
      const r = radius * (1.0 - 0.18 * Math.sin(Math.PI * u));

      for (let j = 0; j < RADIAL; j++) {
        const theta = (j / RADIAL) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const nx = sideA.x * cosT + sideB.x * sinT;
        const ny = sideA.y * cosT + sideB.y * sinT;
        const nz = sideA.z * cosT + sideB.z * sinT;

        const vIdx = i * RADIAL + j;
        posAttr.setXYZ(vIdx, pt.x + nx * r, pt.y + ny * r, pt.z + nz * r);
        normAttr.setXYZ(vIdx, nx, ny, nz);
      }
    }

    posAttr.needsUpdate = true;
    normAttr.needsUpdate = true;
  }

  return { mesh, update };
}

/**
 * Creates per-card damped spring + pendulum state and step integrator.
 */
export function createCardPhysicsState(layout) {
  return {
    // Current position/rotation offsets driven by springs
    pos: new THREE.Vector3(layout.x, layout.y - 0.8, layout.z - 0.5),
    vel: new THREE.Vector3(),
    targetPos: new THREE.Vector3(layout.x, layout.y, layout.z),

    rotX: 0,
    rotY: layout.rotY,
    rotZ: layout.rotZ,
    velRotX: 0,
    velRotY: 0,
    velRotZ: 0,

    scale: layout.scale,
    hover: 0,
    dim: 0,
    tension: 0,
    vibAmp: 0,
    vibTime: 0,
    pluckPhase: 0, // 0: idle, 1: pulling, 2: selected/foreground
    prevAnchor: new THREE.Vector3(),
    hasPrevAnchor: false,
  };
}

/**
 * Advances spring-pendulum physics for one card by dt seconds.
 */
export function stepCardPhysics(state, cfg, layout, handAnchorWorld, mouse, t, dt, opts) {
  const { isHovered, isSelected, anySelected, reducedMotion } = opts;
  const clampedDt = Math.min(dt, 0.04);

  // Smooth hover & dim blend
  const hoverTarget = isHovered && !anySelected ? 1 : 0;
  state.hover += (hoverTarget - state.hover) * Math.min(1, clampedDt * 12);

  const dimTarget = anySelected && !isSelected ? 1 : 0;
  state.dim += (dimTarget - state.dim) * Math.min(1, clampedDt * 8);

  // Hand anchor velocity feeds gentle pendulum inertia into suspended card
  let anchorImpulseX = 0;
  let anchorImpulseZ = 0;
  if (state.hasPrevAnchor && !reducedMotion && !isSelected) {
    anchorImpulseX = (handAnchorWorld.x - state.prevAnchor.x) * 1.4;
    anchorImpulseZ = (handAnchorWorld.z - state.prevAnchor.z) * 1.1;
  }
  state.prevAnchor.copy(handAnchorWorld);
  state.hasPrevAnchor = true;

  // Target spatial position
  if (isSelected) {
    const fgZ = opts.viewportAspect < 1 ? 3.2 : 3.6;
    state.targetPos.set(0, -0.05, fgZ);
  } else {
    const floatY = reducedMotion ? 0 : Math.sin(t * cfg.swaySpeed + cfg.phase) * 0.075 * (1 - state.hover * 0.8);
    const floatX = reducedMotion ? 0 : Math.cos(t * cfg.swaySpeed * 0.6 + cfg.phase) * 0.04 * (1 - state.hover * 0.8);
    const mousePushX = reducedMotion ? 0 : mouse.x * (0.14 + layout.z * 0.06);
    const mousePushY = reducedMotion ? 0 : -mouse.y * 0.08;

    state.targetPos.set(
      layout.x + floatX + mousePushX,
      layout.y + floatY + mousePushY + state.hover * 0.16 - state.dim * 0.12,
      layout.z + state.hover * 0.85 - state.dim * 0.95
    );
  }

  // Pull-down offset during momentary pluck pre-tension
  if (state.pluckPhase === 1) {
    state.targetPos.y -= 0.24;
    state.targetPos.z += 0.35;
  }

  // Spring-damper integration for position
  const stiffness = isSelected ? 115 : 68;
  const damping = isSelected ? 16 : 11.5;

  const ax = (state.targetPos.x - state.pos.x) * stiffness - state.vel.x * damping;
  const ay = (state.targetPos.y - state.pos.y) * stiffness - state.vel.y * damping;
  const az = (state.targetPos.z - state.pos.z) * stiffness - state.vel.z * damping;

  if (reducedMotion) {
    state.pos.lerp(state.targetPos, Math.min(1, clampedDt * 12));
  } else {
    state.vel.x += ax * clampedDt;
    state.vel.y += ay * clampedDt;
    state.vel.z += az * clampedDt;
    state.pos.addScaledVector(state.vel, clampedDt);
  }

  // Pendulum rotation targets
  const swayDamp = 1 - state.hover * 0.86;
  let targetRotX = 0;
  let targetRotY = layout.rotY;
  let targetRotZ = layout.rotZ;

  if (isSelected) {
    targetRotX = 0;
    targetRotY = 0;
    targetRotZ = 0;
  } else if (!reducedMotion) {
    const pendZ = Math.sin(t * cfg.swaySpeed + cfg.phase) * 0.055 * swayDamp;
    const pendX = Math.sin(t * cfg.swaySpeed * 0.72 + cfg.phase) * 0.032 * swayDamp;
    // Slight look-toward-cursor tilt when hovered
    const hoverTiltY = state.hover * (-mouse.x * 0.14);
    const hoverTiltX = state.hover * (-0.06 + mouse.y * 0.08);

    targetRotZ = layout.rotZ * (1 - state.hover * 0.65) + pendZ - anchorImpulseX * 0.45;
    targetRotX = pendX + hoverTiltX + anchorImpulseZ * 0.35;
    targetRotY = layout.rotY * (1 - state.hover * 0.6) + hoverTiltY;
  }

  const rotStiff = isSelected ? 95 : 52;
  const rotDamp = isSelected ? 15 : 9.5;

  if (reducedMotion) {
    state.rotX += (targetRotX - state.rotX) * Math.min(1, clampedDt * 12);
    state.rotY += (targetRotY - state.rotY) * Math.min(1, clampedDt * 12);
    state.rotZ += (targetRotZ - state.rotZ) * Math.min(1, clampedDt * 12);
  } else {
    state.velRotX += ((targetRotX - state.rotX) * rotStiff - state.velRotX * rotDamp) * clampedDt;
    state.velRotY += ((targetRotY - state.rotY) * rotStiff - state.velRotY * rotDamp) * clampedDt;
    state.velRotZ += ((targetRotZ - state.rotZ) * rotStiff - state.velRotZ * rotDamp) * clampedDt;

    state.rotX += state.velRotX * clampedDt;
    state.rotY += state.velRotY * clampedDt;
    state.rotZ += state.velRotZ * clampedDt;
  }

  // Scale blend
  const targetScale = isSelected
    ? layout.scale * 1.16
    : layout.scale * (1 + state.hover * 0.09 - state.dim * 0.06);
  state.scale += (targetScale - state.scale) * Math.min(1, clampedDt * 10);

  // Thread tension & damped harmonic vibration
  const targetTension = state.pluckPhase === 1 ? 1.0 : isSelected ? 0.85 : state.hover * 0.55;
  state.tension += (targetTension - state.tension) * Math.min(1, clampedDt * 14);

  if (state.vibAmp > 0.0002) {
    state.vibTime += clampedDt;
    state.vibAmp *= Math.exp(-3.6 * clampedDt);
  } else {
    state.vibAmp = 0;
  }
}
