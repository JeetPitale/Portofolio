import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { CARDS_DATA } from './data.js';
import { createCardTextureBundle } from './cardTextures.js';
import { loadPuppetHand } from './handRig.js';
import { createCardPhysicsState, createThreadMesh, stepCardPhysics } from './physics.js';

const CARD_W = 1.52;
const CARD_H = 1.9;
const CARD_DEPTH = 0.045;

function createRoundedCardGeometry(w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ShapeGeometry(shape, 12);
  // Normalize UVs to [0..1] for CanvasTexture mapping
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) - x) / w;
    uv[i * 2 + 1] = (pos.getY(i) - y) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

function createRoundedFrameGeometry(w, h, d, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.translate(0, 0, -d / 2);
  return geo;
}

export function getViewportTier() {
  const w = window.innerWidth;
  if (w < 680) return 'mobile';
  if (w < 1080) return 'tablet';
  return 'desktop';
}

export async function createPuppetStage({
  container,
  initialTheme,
  reducedMotion,
  onProgress,
  onHoverChange,
  onSelectCard,
}) {
  let activeTheme = initialTheme;
  let isReducedMotion = reducedMotion;
  let selectedId = null;
  let hoveredId = null;
  let isDestroyed = false;

  // Theme color interpolation targets
  const curBg = new THREE.Color(initialTheme.bgPrimary);
  const tgtBg = new THREE.Color(initialTheme.bgPrimary);
  const curAccent = new THREE.Color(initialTheme.accent);
  const tgtAccent = new THREE.Color(initialTheme.accent);
  const curThreadBase = new THREE.Color(initialTheme.threadBase);
  const tgtThreadBase = new THREE.Color(initialTheme.threadBase);
  const curHighlight = new THREE.Color(initialTheme.textPrimary);
  const tgtHighlight = new THREE.Color(initialTheme.textPrimary);
  const curCardSurface = new THREE.Color(initialTheme.surfaceCard);
  const tgtCardSurface = new THREE.Color(initialTheme.surfaceCard);
  const curHandTint = new THREE.Color(initialTheme.handTint);
  const tgtHandTint = new THREE.Color(initialTheme.handTint);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(curBg.getHex(), 0.032);

  const camera = new THREE.PerspectiveCamera(
    44,
    window.innerWidth / window.innerHeight,
    0.1,
    60
  );

  function getBaseCameraZ() {
    const aspect = window.innerWidth / window.innerHeight;
    if (aspect < 0.65) return 16.4;
    if (aspect < 1.0) return 13.0;
    if (aspect < 1.35) return 10.8;
    return 9.8;
  }
  camera.position.set(0, 0.15, getBaseCameraZ());

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    alpha: true,
  });
  renderer.setClearColor(0x000000, 0);
  let maxDpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(maxDpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Subtle studio environment reflection for realistic skin & metallic eyelets
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
  roomEnv.dispose();
  pmrem.dispose();

  // Cinematic Lighting Rig
  const hemiLight = new THREE.HemisphereLight(
    new THREE.Color(initialTheme.ambientSky),
    new THREE.Color(initialTheme.ambientGround),
    0.85
  );
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(new THREE.Color(initialTheme.keyLight), 2.15);
  keyLight.position.set(3.2, 6.8, 6.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  keyLight.shadow.camera.left = -6;
  keyLight.shadow.camera.right = 6;
  keyLight.shadow.camera.top = 6;
  keyLight.shadow.camera.bottom = -6;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(new THREE.Color(initialTheme.rimLight), 6.8, 24, 1.4);
  rimLight.position.set(-4.2, 3.0, 2.2);
  scene.add(rimLight);

  const warmBackRim = new THREE.PointLight(new THREE.Color(initialTheme.rimLight), 4.8, 18, 1.5);
  warmBackRim.position.set(2.8, 3.8, -1.6);
  scene.add(warmBackRim);

  const fillLight = new THREE.PointLight(new THREE.Color(initialTheme.fillLight), 3.6, 20, 1.5);
  fillLight.position.set(4.0, -2.5, 4.2);
  scene.add(fillLight);

  const handSpot = new THREE.SpotLight(new THREE.Color(initialTheme.keyLight), 7.5, 18, Math.PI / 4.5, 0.65, 1.2);
  handSpot.position.set(0.4, 6.2, 3.8);
  handSpot.target.position.set(0, 1.8, 0);
  scene.add(handSpot);
  scene.add(handSpot.target);

  // Atmospheric dark floating particles (reference-inspired dust/stars)
  const PARTICLE_COUNT = 220;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(PARTICLE_COUNT * 3);
  const pSeeds = new Float32Array(PARTICLE_COUNT);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 18;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;
    pSeeds[i] = Math.random() * Math.PI * 2;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: new THREE.Color(initialTheme.particleColor),
    size: 0.048,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Load provided 3D hand model (hand.glb)
  const handRig = await loadPuppetHand(scene, onProgress);

  // Build the 7 suspended 3D cards + physical threads
  const faceGeo = createRoundedCardGeometry(CARD_W, CARD_H, 0.075);
  const frameGeo = createRoundedFrameGeometry(CARD_W + 0.035, CARD_H + 0.035, CARD_DEPTH, 0.085);
  const eyeletGeo = new THREE.TorusGeometry(0.055, 0.015, 10, 24);

  let currentTier = getViewportTier();
  const fingerImpulses = [0, 0, 0, 0, 0];

  const cardEntities = CARDS_DATA.map((cfg, idx) => {
    const layout = cfg[currentTier];
    const group = new THREE.Group();
    group.position.set(layout.x, layout.y, layout.z);
    group.scale.setScalar(layout.scale);
    scene.add(group);

    // Metallic/glass frame slab with realistic frosted clearcoat reflections
    const frameMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initialTheme.surfaceCard),
      emissive: new THREE.Color(initialTheme.cardRim || initialTheme.accent),
      emissiveIntensity: 0.08,
      roughness: 0.24,
      metalness: 0.22,
      clearcoat: 0.92,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.15,
      transparent: true,
      opacity: 0.90,
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.y = 0.017;
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    group.add(frameMesh);

    // Front crisp UI texture face
    const texBundle = createCardTextureBundle(cfg, initialTheme, idx);
    texBundle.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const faceMat = new THREE.MeshStandardMaterial({
      map: texBundle.texture,
      roughness: 0.55,
      metalness: 0.08,
      emissive: new THREE.Color(initialTheme.accent),
      emissiveIntensity: 0.02,
      transparent: true,
      opacity: 1,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.position.z = CARD_DEPTH / 2 + 0.014;
    faceMesh.userData.cardId = cfg.id;
    group.add(faceMesh);

    // Back face subtle glass plate
    const backMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(initialTheme.bgSecondary),
      roughness: 0.3,
      metalness: 0.2,
      transparent: true,
      opacity: 0.92,
    });
    const backMesh = new THREE.Mesh(faceGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -(CARD_DEPTH / 2 + 0.013);
    group.add(backMesh);

    // Top suspension eyelet
    const eyeletMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialTheme.accent),
      emissive: new THREE.Color(initialTheme.accent),
      emissiveIntensity: 0.25,
      metalness: 0.85,
      roughness: 0.2,
    });
    const eyelet = new THREE.Mesh(eyeletGeo, eyeletMat);
    eyelet.position.set(0, 0.055, 0);
    group.add(eyelet);

    const hook = new THREE.Object3D();
    hook.position.set(0, 0.095, 0);
    group.add(hook);

    // Dynamic 3D Thread Mesh
    const threadMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialTheme.threadBase),
      emissive: new THREE.Color(initialTheme.threadBase),
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.2,
      transparent: true,
      opacity: 0.82,
    });
    const thread = createThreadMesh(threadMat);
    scene.add(thread.mesh);

    const physics = createCardPhysicsState(layout);

    // Staggered entrance animation
    gsap.fromTo(
      physics.pos,
      { y: layout.y - 1.8, z: layout.z - 1.4 },
      {
        y: layout.y,
        z: layout.z,
        duration: isReducedMotion ? 0.2 : 1.15,
        delay: isReducedMotion ? 0 : 0.1 + idx * 0.09,
        ease: 'elastic.out(1, 0.72)',
      }
    );

    return {
      cfg,
      group,
      faceMesh,
      frameMat,
      faceMat,
      backMat,
      eyeletMat,
      hook,
      thread,
      threadMat,
      texBundle,
      physics,
    };
  });

  const interactiveMeshes = cardEntities.map((c) => c.faceMesh);

  // Pointer & Raycast Tracking
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-10, -10);
  const mouseParallax = { x: 0, y: 0 };
  let isTouchDevice = false;

  function updatePointerFromEvent(e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    mouseParallax.x = pointer.x;
    mouseParallax.y = pointer.y;
  }

  function onPointerMove(e) {
    if (e.pointerType === 'touch') isTouchDevice = true;
    updatePointerFromEvent(e);
  }

  function onPointerDown(e) {
    if (e.pointerType === 'touch') isTouchDevice = true;
    updatePointerFromEvent(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (!hits.length) return;
    const hitId = hits[0].object.userData.cardId;
    if (!hitId) return;

    if (selectedId && selectedId !== hitId) return;

    // On touch devices: first tap previews (hover tab), second tap plucks & opens
    if (isTouchDevice && hoveredId !== hitId && !selectedId) {
      hoveredId = hitId;
      emitHoverState();
      return;
    }

    if (!selectedId) {
      pluckAndSelect(hitId);
    }
  }

  function onMouseLeave() {
    pointer.set(-10, -10);
    if (!isTouchDevice && hoveredId !== null) {
      hoveredId = null;
      emitHoverState();
    }
  }

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  document.documentElement.addEventListener('mouseleave', onMouseLeave);

  function getHandBasePos() {
    if (currentTier === 'mobile') return { x: 0.02, y: 4.15, z: -0.55 };
    if (currentTier === 'tablet') return { x: 0.04, y: 3.35, z: -0.45 };
    return { x: 0.05, y: 3.05, z: -0.35 };
  }

  function projectCardToScreen(entity) {
    const zFront = CARD_DEPTH / 2 + 0.02;
    const pCenter = new THREE.Vector3(0, -CARD_H / 2, zFront);
    const pTop = new THREE.Vector3(0, 0, zFront);
    const pBottom = new THREE.Vector3(0, -CARD_H, zFront);
    const pLeft = new THREE.Vector3(-CARD_W / 2, -CARD_H / 2, zFront);
    const pRight = new THREE.Vector3(CARD_W / 2, -CARD_H / 2, zFront);

    [pCenter, pTop, pBottom, pLeft, pRight].forEach((pt) => {
      pt.applyMatrix4(entity.group.matrixWorld).project(camera);
    });

    const toPx = (pt) => ({
      x: (pt.x * 0.5 + 0.5) * window.innerWidth,
      y: (-pt.y * 0.5 + 0.5) * window.innerHeight,
    });

    const c = toPx(pCenter);
    const top = toPx(pTop);
    const bot = toPx(pBottom);
    const left = toPx(pLeft);
    const right = toPx(pRight);

    const width = Math.hypot(right.x - left.x, right.y - left.y);
    const height = Math.hypot(bot.x - top.x, bot.y - top.y);

    return {
      x: c.x,
      y: c.y,
      width,
      height,
      tiltDeg: -(entity.physics.rotZ * 180) / Math.PI,
    };
  }

  function emitHoverState() {
    if (!onHoverChange) return;
    if (!hoveredId || selectedId) {
      onHoverChange(null);
      return;
    }
    const entity = cardEntities.find((c) => c.cfg.id === hoveredId);
    if (!entity) {
      onHoverChange(null);
      return;
    }
    onHoverChange({
      card: entity.cfg,
      pos: projectCardToScreen(entity),
      isTouch: isTouchDevice,
    });
  }

  /**
   * Executes the two-phase physical pluck:
   *  1. Pulls card & corresponding finger down briefly, stretching thread taut.
   *  2. Releases into elastic standing-wave vibration + foreground flight.
   */
  function pluckAndSelect(cardId) {
    const entity = cardEntities.find((c) => c.cfg.id === cardId);
    if (!entity) return;

    selectedId = cardId;
    hoveredId = null;
    if (onHoverChange) onHoverChange(null);

    const fIdx = entity.cfg.fingerIndex;
    entity.physics.pluckPhase = 1;

    // Phase 1: Tug card & corresponding finger down briefly, stretching thread taut
    gsap.killTweensOf(fingerImpulses);
    gsap.to(fingerImpulses, {
      [fIdx]: 0.25,
      duration: isReducedMotion ? 0.04 : 0.11,
      ease: 'power2.out',
      onComplete: () => {
        // Phase 2: Release into elastic string vibration & foreground flight
        entity.physics.pluckPhase = 2;
        entity.physics.vibAmp = isReducedMotion ? 0 : 0.105;
        entity.physics.vibTime = 0;

        gsap.to(fingerImpulses, {
          [fIdx]: -0.09,
          duration: isReducedMotion ? 0.04 : 0.22,
          ease: 'back.out(2.4)',
          onComplete: () => {
            gsap.to(fingerImpulses, { [fIdx]: 0, duration: 0.6, ease: 'sine.out' });
          },
        });

        // Open detail panel as the card flies into foreground
        gsap.delayedCall(isReducedMotion ? 0.02 : 0.10, () => {
          if (selectedId === cardId && onSelectCard) {
            onSelectCard(entity.cfg);
          }
        });
      },
    });
  }

  function releaseSelection() {
    if (!selectedId) return;
    const prev = cardEntities.find((c) => c.cfg.id === selectedId);
    selectedId = null;
    if (prev) {
      prev.physics.pluckPhase = 0;
      prev.physics.vibAmp = isReducedMotion ? 0 : 0.055;
      prev.physics.vibTime = 0;
      const fIdx = prev.cfg.fingerIndex;
      gsap.to(fingerImpulses, {
        [fIdx]: 0.10,
        duration: 0.14,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut',
      });
    }
  }

  function setHoveredCardById(cardId) {
    hoveredId = cardId;
    emitHoverState();
  }

  function setTheme(nextTheme) {
    activeTheme = nextTheme;
    tgtBg.set(nextTheme.bgPrimary);
    tgtAccent.set(nextTheme.accent);
    tgtThreadBase.set(nextTheme.threadBase);
    tgtHighlight.set(nextTheme.textPrimary);
    tgtCardSurface.set(nextTheme.surfaceCard);
    tgtHandTint.set(nextTheme.handTint);

    // Smoothly tween light colors
    const sky = new THREE.Color(nextTheme.ambientSky);
    const ground = new THREE.Color(nextTheme.ambientGround);
    const key = new THREE.Color(nextTheme.keyLight);
    const rim = new THREE.Color(nextTheme.rimLight);
    const fill = new THREE.Color(nextTheme.fillLight);
    const pCol = new THREE.Color(nextTheme.particleColor);

    gsap.to(hemiLight.color, { r: sky.r, g: sky.g, b: sky.b, duration: 0.75 });
    gsap.to(hemiLight.groundColor, { r: ground.r, g: ground.g, b: ground.b, duration: 0.75 });
    gsap.to(keyLight.color, { r: key.r, g: key.g, b: key.b, duration: 0.75 });
    gsap.to(handSpot.color, { r: key.r, g: key.g, b: key.b, duration: 0.75 });
    gsap.to(rimLight.color, { r: rim.r, g: rim.g, b: rim.b, duration: 0.75 });
    gsap.to(warmBackRim.color, { r: rim.r, g: rim.g, b: rim.b, duration: 0.75 });
    gsap.to(fillLight.color, { r: fill.r, g: fill.g, b: fill.b, duration: 0.75 });
    gsap.to(pMat.color, { r: pCol.r, g: pCol.g, b: pCol.b, duration: 0.75 });

    // Update each card's procedural canvas texture to strictly match new palette
    cardEntities.forEach((entity) => {
      entity.texBundle.updateTheme(nextTheme);
      const cardCol = new THREE.Color(nextTheme.surfaceCard);
      const sec = new THREE.Color(nextTheme.bgSecondary);
      gsap.to(entity.frameMat.color, { r: cardCol.r, g: cardCol.g, b: cardCol.b, duration: 0.6 });
      gsap.to(entity.backMat.color, { r: sec.r, g: sec.g, b: sec.b, duration: 0.6 });
    });
  }

  function setReducedMotion(val) {
    isReducedMotion = val;
  }

  function setQualityMode(high) {
    maxDpr = high ? Math.min(window.devicePixelRatio || 1, 2) : 1.15;
    renderer.setPixelRatio(maxDpr);
    renderer.shadowMap.enabled = high;
  }

  function onResize() {
    const prevTier = currentTier;
    currentTier = getViewportTier();
    camera.aspect = window.innerWidth / window.innerHeight;
    if (prevTier !== currentTier) {
      camera.position.z = getBaseCameraZ();
    }
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  // Adaptive FPS monitor to keep frame pacing smooth on lower-end GPUs
  let slowFrames = 0;
  let lastTime = performance.now();
  const clock = new THREE.Clock();
  const tmpTipWorld = new THREE.Vector3();
  const tmpHookWorld = new THREE.Vector3();

  function tick(now) {
    if (isDestroyed) return;
    requestAnimationFrame(tick);

    const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
    lastTime = now;
    const t = clock.getElapsedTime();

    // Auto-adapt pixel ratio if sustained frame drops occur
    if (dt > 0.04 && maxDpr > 1.25) {
      slowFrames++;
      if (slowFrames > 45) {
        maxDpr = 1.25;
        renderer.setPixelRatio(maxDpr);
      }
    } else {
      slowFrames = Math.max(0, slowFrames - 1);
    }

    // Smooth theme color interpolation in WebGL loop
    curBg.lerp(tgtBg, 0.07);
    curAccent.lerp(tgtAccent, 0.07);
    curThreadBase.lerp(tgtThreadBase, 0.07);
    curHighlight.lerp(tgtHighlight, 0.07);
    curCardSurface.lerp(tgtCardSurface, 0.07);
    curHandTint.lerp(tgtHandTint, 0.07);

    scene.fog.color.copy(curBg);

    // Update hand rig & subtle finger articulation
    const handBase = getHandBasePos();
    handRig.update(t, mouseParallax, fingerImpulses, handBase, curAccent, isReducedMotion);
    handRig.setMaterialTint(curHandTint);

    // Hover raycast (skip on pure touch unless tapped)
    if (!selectedId && !isTouchDevice) {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const nextHover = hits.length ? hits[0].object.userData.cardId : null;
      if (nextHover !== hoveredId) {
        hoveredId = nextHover;
        renderer.domElement.style.cursor = hoveredId ? 'pointer' : 'default';
      }
    } else {
      renderer.domElement.style.cursor = selectedId ? 'default' : hoveredId ? 'pointer' : 'default';
    }

    // Step physics & update cards + threads
    const aspect = window.innerWidth / window.innerHeight;
    const anySelected = selectedId !== null;

    for (const entity of cardEntities) {
      const layout = entity.cfg[currentTier];
      const isHovered = hoveredId === entity.cfg.id;
      const isSelected = selectedId === entity.cfg.id;

      handRig.getTipWorldPosition(entity.cfg.fingerIndex, tmpTipWorld);

      stepCardPhysics(entity.physics, entity.cfg, layout, tmpTipWorld, mouseParallax, t, dt, {
        isHovered,
        isSelected,
        anySelected,
        reducedMotion: isReducedMotion,
        viewportAspect: aspect,
      });

      entity.group.position.copy(entity.physics.pos);
      entity.group.rotation.set(entity.physics.rotX, entity.physics.rotY, entity.physics.rotZ);
      entity.group.scale.setScalar(entity.physics.scale);
      entity.group.updateMatrixWorld(true);

      // Visual rim glow & dimming
      const h = entity.physics.hover;
      const d = entity.physics.dim;

      entity.frameMat.emissive.copy(curThreadBase).lerp(curAccent, h);
      entity.frameMat.emissiveIntensity = 0.06 + h * 0.44 + (isSelected ? 0.35 : 0);
      entity.frameMat.opacity = 0.88 + h * 0.10 - d * 0.56;

      entity.faceMat.emissive.copy(curAccent);
      entity.faceMat.emissiveIntensity = 0.02 + h * 0.14;
      entity.faceMat.opacity = (0.94 + h * 0.06) - d * 0.60;
      entity.backMat.opacity = 0.86 - d * 0.58;

      entity.eyeletMat.color.copy(h > 0.2 || isSelected ? curHighlight : curAccent);
      entity.eyeletMat.emissive.copy(curAccent);
      entity.eyeletMat.emissiveIntensity = 0.28 + h * 0.65;

      // Update dynamic 3D thread locked to finger & card hook
      entity.hook.getWorldPosition(tmpHookWorld);
      const threadHighlightFactor = Math.max(h, isSelected ? 1 : 0);
      entity.threadMat.color.copy(curThreadBase).lerp(curAccent, threadHighlightFactor * 0.85);
      entity.threadMat.emissive.copy(curThreadBase).lerp(curHighlight, threadHighlightFactor * 0.72);
      entity.threadMat.emissiveIntensity = 0.32 + threadHighlightFactor * 0.95 - d * 0.25;
      entity.threadMat.opacity = (0.78 + threadHighlightFactor * 0.22) * (1 - d * 0.58);

      const radius = 0.0065 + threadHighlightFactor * 0.0035;
      entity.thread.update(
        tmpTipWorld,
        tmpHookWorld,
        entity.cfg.sag,
        entity.physics.tension,
        entity.physics.vibAmp,
        entity.physics.vibTime,
        radius
      );
    }

    // Keep hover details tab synced to projected 3D card coordinates
    if (hoveredId && !selectedId && onHoverChange) {
      const hoveredEntity = cardEntities.find((c) => c.cfg.id === hoveredId);
      if (hoveredEntity) {
        onHoverChange({
          card: hoveredEntity.cfg,
          pos: projectCardToScreen(hoveredEntity),
          isTouch: isTouchDevice,
        });
      }
    } else if (!hoveredId && !selectedId && onHoverChange) {
      onHoverChange(null);
    }

    // Gentle floating particles
    if (!isReducedMotion) {
      const posArr = pGeo.attributes.position.array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const seed = pSeeds[i];
        posArr[i * 3 + 1] += Math.sin(t * 0.45 + seed) * 0.0014;
        posArr[i * 3] += Math.cos(t * 0.35 + seed) * 0.0009;
      }
      pGeo.attributes.position.needsUpdate = true;
    }

    // Smooth camera parallax
    const baseCamZ = getBaseCameraZ();
    const camTargetX = isReducedMotion || selectedId ? 0 : mouseParallax.x * 0.85;
    const camTargetY = isReducedMotion || selectedId ? 0.15 : 0.15 - mouseParallax.y * 0.48;
    const camTargetZ = selectedId ? baseCamZ - 0.55 : baseCamZ;

    camera.position.x += (camTargetX - camera.position.x) * 0.045;
    camera.position.y += (camTargetY - camera.position.y) * 0.045;
    camera.position.z += (camTargetZ - camera.position.z) * 0.05;
    camera.lookAt(0, -0.25, 0);

    // Subtle synchronized depth parallax on the frosted background image
    const bgShiftX = isReducedMotion ? 0 : -mouseParallax.x * 14;
    const bgShiftY = isReducedMotion ? 0 : -mouseParallax.y * 10;
    document.documentElement.style.setProperty('--bg-px', `${bgShiftX.toFixed(1)}px`);
    document.documentElement.style.setProperty('--bg-py', `${bgShiftY.toFixed(1)}px`);

    renderer.render(scene, camera);
  }

  requestAnimationFrame(tick);

  return {
    pluckAndSelect,
    releaseSelection,
    setHoveredCardById,
    setTheme,
    setReducedMotion,
    setQualityMode,
    destroy() {
      isDestroyed = true;
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      renderer.dispose();
    },
  };
}
