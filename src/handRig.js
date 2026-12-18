import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * Finger metadata in hand.glb local coordinates.
 * Derived directly from vertex slice inspection of hand.glb:
 *   0: Thumb, 1: Index, 2: Middle, 3: Ring, 4: Pinky
 */
const FINGER_SPECS = [
  {
    name: 'thumb',
    knuckle: new THREE.Vector3(0.03, -0.18, 0.48),
    tip: new THREE.Vector3(0.03, -0.55, 0.49),
    ringOffset: new THREE.Vector3(0.0, 0.11, -0.01),
    ringRadius: 0.068,
    curlAxis: 'z',
    phase: 0.0,
    amp: 0.11,
  },
  {
    name: 'index',
    knuckle: new THREE.Vector3(0.52, -0.30, 0.35),
    tip: new THREE.Vector3(0.605, -0.913, 0.391),
    ringOffset: new THREE.Vector3(0.0, 0.14, 0.0),
    ringRadius: 0.061,
    curlAxis: 'z',
    phase: 1.1,
    amp: 0.13,
  },
  {
    name: 'middle',
    knuckle: new THREE.Vector3(0.48, -0.30, 0.14),
    tip: new THREE.Vector3(0.427, -0.980, 0.157),
    ringOffset: new THREE.Vector3(0.01, 0.15, 0.0),
    ringRadius: 0.063,
    curlAxis: 'z',
    phase: 2.2,
    amp: 0.14,
  },
  {
    name: 'ring',
    knuckle: new THREE.Vector3(0.42, -0.30, -0.06),
    tip: new THREE.Vector3(0.371, -0.867, -0.026),
    ringOffset: new THREE.Vector3(0.01, 0.14, -0.01),
    ringRadius: 0.059,
    curlAxis: 'z',
    phase: 3.4,
    amp: 0.12,
  },
  {
    name: 'pinky',
    knuckle: new THREE.Vector3(0.36, -0.28, -0.21),
    tip: new THREE.Vector3(0.361, -0.734, -0.170),
    ringOffset: new THREE.Vector3(0.01, 0.12, -0.01),
    ringRadius: 0.052,
    curlAxis: 'z',
    phase: 4.5,
    amp: 0.14,
  },
];

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Classifies each vertex of hand.glb into one of the 5 fingers with a smooth
 * bend weight [0..1] from knuckle to fingertip, preserving original geometry.
 */
function attachFingerWeights(geometry) {
  const pos = geometry.attributes.position;
  const count = pos.count;
  const fingerData = new Float32Array(count * 2);

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    let fIdx = -1;
    let weight = 0;

    if (x < 0.22 && z > 0.24 && y < -0.16) {
      fIdx = 0; // Thumb
      weight = smoothstep(-0.18, -0.55, y);
    } else if (x > 0.22 && y < -0.28) {
      if (z >= 0.24) {
        fIdx = 1; // Index
        weight = smoothstep(-0.30, -0.92, y);
      } else if (z >= 0.035) {
        fIdx = 2; // Middle
        weight = smoothstep(-0.30, -0.98, y);
      } else if (z >= -0.135) {
        fIdx = 3; // Ring
        weight = smoothstep(-0.30, -0.87, y);
      } else {
        fIdx = 4; // Pinky
        weight = smoothstep(-0.28, -0.74, y);
      }
    }

    fingerData[i * 2] = fIdx;
    fingerData[i * 2 + 1] = weight;
  }

  geometry.setAttribute('aFinger', new THREE.BufferAttribute(fingerData, 2));
}

/**
 * Installs a GPU vertex-shader hook on the GLB material so all 5 fingers
 * articulate smoothly without modifying original mesh topology or CPU buffers.
 */
function installFingerShader(material, uniforms) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uFingerCurl = uniforms.uFingerCurl;
    shader.uniforms.uFingerSplay = uniforms.uFingerSplay;
    shader.uniforms.uKnuckles = uniforms.uKnuckles;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      attribute vec2 aFinger;
      uniform float uFingerCurl[5];
      uniform float uFingerSplay[5];
      uniform vec3 uKnuckles[5];

      vec3 rotateZAround(vec3 p, vec3 pivot, float angle) {
        vec3 d = p - pivot;
        float c = cos(angle);
        float s = sin(angle);
        return pivot + vec3(d.x * c - d.y * s, d.x * s + d.y * c, d.z);
      }
      vec3 rotateXAround(vec3 p, vec3 pivot, float angle) {
        vec3 d = p - pivot;
        float c = cos(angle);
        float s = sin(angle);
        return pivot + vec3(d.x, d.y * c - d.z * s, d.y * s + d.z * c);
      }`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
      int fIdxNorm = int(aFinger.x + 0.5);
      float fW = aFinger.y;
      if (fIdxNorm >= 0 && fIdxNorm < 5 && fW > 0.001) {
        float ang = 0.0;
        float sp = 0.0;
        for (int k = 0; k < 5; k++) {
          if (k == fIdxNorm) {
            ang = uFingerCurl[k] * fW;
            sp = uFingerSplay[k] * fW;
          }
        }
        float c1 = cos(ang); float s1 = sin(ang);
        objectNormal = vec3(
          objectNormal.x * c1 - objectNormal.y * s1,
          objectNormal.x * s1 + objectNormal.y * c1,
          objectNormal.z
        );
        float c2 = cos(sp); float s2 = sin(sp);
        objectNormal = vec3(
          objectNormal.x,
          objectNormal.y * c2 - objectNormal.z * s2,
          objectNormal.y * s2 + objectNormal.z * c2
        );
      }`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      int fIdxPos = int(aFinger.x + 0.5);
      float fWPos = aFinger.y;
      if (fIdxPos >= 0 && fIdxPos < 5 && fWPos > 0.001) {
        vec3 piv = vec3(0.0);
        float ang = 0.0;
        float sp = 0.0;
        for (int k = 0; k < 5; k++) {
          if (k == fIdxPos) {
            piv = uKnuckles[k];
            ang = uFingerCurl[k] * fWPos;
            sp = uFingerSplay[k] * fWPos;
          }
        }
        transformed = rotateZAround(transformed, piv, ang);
        transformed = rotateXAround(transformed, piv, sp);
      }`
    );
  };
  material.customProgramCacheKey = () => 'hand-finger-rig-v1';
}

/**
 * Loads hand.glb, preserves original geometry/textures, attaches finger rig &
 * thread-tie collars, and exposes frame update + exact world tip anchors.
 */
export async function loadPuppetHand(scene, onProgress) {
  const loader = new GLTFLoader();

  const gltf = await new Promise((resolve, reject) => {
    loader.load(
      './hand.glb',
      resolve,
      (xhr) => {
        if (onProgress && xhr.total > 0) {
          onProgress(Math.min(1, xhr.loaded / xhr.total));
        }
      },
      reject
    );
  });

  const root = new THREE.Group();
  root.name = 'PuppetHandRoot';

  const model = gltf.scene;

  // Pose the loaded hand so wrist descends from top-back and the 5 fingers
  // arch gracefully across the top-center of the viewport, matching the
  // puppeteer composition.
  const modelPivot = new THREE.Group();
  modelPivot.rotation.set(0.32, -Math.PI * 0.48, -0.14);
  modelPivot.scale.setScalar(2.05);
  modelPivot.add(model);
  root.add(modelPivot);

  const uniforms = {
    uFingerCurl: { value: [0, 0, 0, 0, 0] },
    uFingerSplay: { value: [0, 0, 0, 0, 0] },
    uKnuckles: { value: FINGER_SPECS.map((f) => f.knuckle.clone()) },
  };

  const processedMaterials = new Set();

  model.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = true;

    attachFingerWeights(obj.geometry);

    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach((mat) => {
      if (!mat || processedMaterials.has(mat)) return;
      processedMaterials.add(mat);
      mat.envMapIntensity = 0.85;
      mat.roughness = Math.min(1, (mat.roughness ?? 0.6) * 0.92);
      installFingerShader(mat, uniforms);
      mat.needsUpdate = true;
    });
  });

  // Subtle glowing marionette rings around the distal phalanges where threads tie
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x8eb69b,
    emissive: 0x8eb69b,
    emissiveIntensity: 0.65,
    roughness: 0.25,
    metalness: 0.75,
  });

  const fingerTieAnchors = FINGER_SPECS.map((spec) => {
    const anchor = new THREE.Object3D();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(spec.ringRadius, 0.0085, 10, 28),
      ringMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.015, 0);
    anchor.add(ring);
    model.add(anchor);
    return { anchor, ring, spec };
  });

  // Position top-center of stage
  root.position.set(0.05, 3.05, -0.35);
  scene.add(root);

  const curCurls = [0, 0, 0, 0, 0];
  const curSplays = [0, 0, 0, 0, 0];
  const tmpTip = new THREE.Vector3();

  /**
   * Computes exact local finger tie position matching the GPU vertex shader.
   */
  function computeTransformedTip(idx, curl, splay, outVec) {
    const spec = FINGER_SPECS[idx];
    const piv = spec.knuckle;
    outVec.copy(spec.tip).add(spec.ringOffset).sub(piv);

    // Apply same Z then X rotation as shader (at tip weight ~ 0.88)
    const w = 0.88;
    const az = curl * w;
    const ax = splay * w;

    const cz = Math.cos(az), sz = Math.sin(az);
    const x1 = outVec.x * cz - outVec.y * sz;
    const y1 = outVec.x * sz + outVec.y * cz;
    const z1 = outVec.z;

    const cx = Math.cos(ax), sx = Math.sin(ax);
    outVec.set(
      x1,
      y1 * cx - z1 * sx,
      y1 * sx + z1 * cx
    ).add(piv);

    return outVec;
  }

  function update(t, mouse, fingerImpulses, basePos, themeAccent, reducedMotion) {
    // Hand breathing + cursor-responsive wrist tilt
    const breathY = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.065;
    const swayZ = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.025;
    const swayX = reducedMotion ? 0 : Math.cos(t * 0.45) * 0.022;

    const targetX = basePos.x + (reducedMotion ? 0 : mouse.x * 0.24);
    const targetY = basePos.y + breathY + (reducedMotion ? 0 : -mouse.y * 0.14);
    const targetZ = basePos.z;

    root.position.x += (targetX - root.position.x) * 0.06;
    root.position.y += (targetY - root.position.y) * 0.06;
    root.position.z += (targetZ - root.position.z) * 0.06;

    const targetRotY = (reducedMotion ? 0 : mouse.x * 0.12);
    const targetRotX = swayX + (reducedMotion ? 0 : -mouse.y * 0.09);
    const targetRotZ = swayZ + (reducedMotion ? 0 : -mouse.x * 0.06);

    root.rotation.x += (targetRotX - root.rotation.x) * 0.06;
    root.rotation.y += (targetRotY - root.rotation.y) * 0.06;
    root.rotation.z += (targetRotZ - root.rotation.z) * 0.06;

    // Update each finger's curl, splay & ring anchor
    for (let i = 0; i < 5; i++) {
      const spec = FINGER_SPECS[i];
      const idleCurl = reducedMotion
        ? 0
        : Math.sin(t * 1.15 + spec.phase) * spec.amp +
          Math.sin(t * 2.1 + spec.phase * 1.7) * 0.035;
      const mouseCurl = reducedMotion ? 0 : -mouse.y * 0.07 + (i - 2) * mouse.x * 0.025;
      const impulse = fingerImpulses ? fingerImpulses[i] : 0;

      const targetCurl = idleCurl + mouseCurl + impulse;
      const targetSplay = reducedMotion
        ? 0
        : Math.sin(t * 0.7 + spec.phase) * 0.028 + mouse.x * 0.03;

      curCurls[i] += (targetCurl - curCurls[i]) * 0.12;
      curSplays[i] += (targetSplay - curSplays[i]) * 0.10;

      uniforms.uFingerCurl.value[i] = curCurls[i];
      uniforms.uFingerSplay.value[i] = curSplays[i];

      computeTransformedTip(i, curCurls[i], curSplays[i], tmpTip);
      fingerTieAnchors[i].anchor.position.copy(tmpTip);
    }

    // Smoothly tint finger rings to match active theme accent
    ringMat.color.lerp(themeAccent, 0.08);
    ringMat.emissive.lerp(themeAccent, 0.08);

    root.updateMatrixWorld(true);
  }

  function getTipWorldPosition(fingerIdx, outVec) {
    const idx = Math.max(0, Math.min(4, fingerIdx));
    return fingerTieAnchors[idx].anchor.getWorldPosition(outVec);
  }

  function setMaterialTint(color) {
    processedMaterials.forEach((mat) => {
      mat.color.lerp(color, 0.08);
    });
  }

  return {
    root,
    update,
    getTipWorldPosition,
    setMaterialTint,
  };
}
