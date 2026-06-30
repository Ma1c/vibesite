'use client';

/* eslint-disable react-hooks/immutability --
   This module performs imperative Three.js buffer mutation inside
   useFrame (the standard @react-three/fiber pattern for animated
   particle systems). Mutating typed arrays / geometry attributes /
   uniforms is intentional and does not fit React's render-purity
   model, so the React Compiler rule is disabled here by design. */

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { vibeState } from './store';

/* ============================================================
   Vibe Coding — 3D Scene
   A single particle system (4000 points) that morphs through
   four target formations driven by scroll progress:
     0  Hero      → noisy organic blob        (#E99E57 sand)
     1  Manifesto → crystal lattice / grid    (#9BBFA4 sage)
     2  Features  → 3 clusters behind cards   (hover → terracotta)
     3  CTA       → vortex collapse → glass   (#D07746 terracotta)
   ============================================================ */

const PARTICLE_COUNT = 4000;

// New bold high-contrast palette:
//   Hero blob       = purple #7331FF (primary accent)
//   Manifesto crystal + Features clusters = yellow #FFC01E (secondary accent)
//   CTA glass sphere + feature-card hover  = purple #7331FF
const COLOR_SAND = new THREE.Color('#7331FF');       // hero blob → purple
const COLOR_SAGE = new THREE.Color('#FFC01E');       // crystal + clusters → yellow
const COLOR_TERRACOTTA = new THREE.Color('#7331FF'); // vortex/glass + hover → purple

function smoothstep(x: number) {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

type Shapes = {
  blob: Float32Array;
  crystal: Float32Array;
  clusters: Float32Array;
  vortex: Float32Array;
  clusterCenters: THREE.Vector3[];
};

/** Precompute the four target shape position buffers (each count*3 floats). */
function generateShapes(count: number): Shapes {
  const blob = new Float32Array(count * 3);
  const crystal = new Float32Array(count * 3);
  const clusters = new Float32Array(count * 3);
  const vortex = new Float32Array(count * 3);

  const clusterCenters = [
    new THREE.Vector3(-2.4, 0.1, 0),
    new THREE.Vector3(0, -0.1, 0),
    new THREE.Vector3(2.4, 0.1, 0),
  ];

  for (let i = 0; i < count; i++) {
    // Shape 0: noisy organic blob
    const u0 = Math.random();
    const v0 = Math.random();
    const th0 = 2 * Math.PI * u0;
    const ph0 = Math.acos(2 * v0 - 1);
    const r0 = 1.7 + (Math.random() - 0.5) * 0.35;
    blob[i * 3] = r0 * Math.sin(ph0) * Math.cos(th0);
    blob[i * 3 + 1] = r0 * Math.sin(ph0) * Math.sin(th0);
    blob[i * 3 + 2] = r0 * Math.cos(ph0);

    // Shape 2: 3 clusters
    const c = clusterCenters[i % 3];
    const u2 = Math.random();
    const v2 = Math.random();
    const th2 = 2 * Math.PI * u2;
    const ph2 = Math.acos(2 * v2 - 1);
    const r2 = 0.75 + (Math.random() - 0.5) * 0.25;
    clusters[i * 3] = c.x + r2 * Math.sin(ph2) * Math.cos(th2);
    clusters[i * 3 + 1] = c.y + r2 * Math.sin(ph2) * Math.sin(th2);
    clusters[i * 3 + 2] = c.z + r2 * Math.cos(ph2);

    // Shape 3: vortex sphere (final glass core)
    const u3 = Math.random();
    const v3 = Math.random();
    const th3 = 2 * Math.PI * u3;
    const ph3 = Math.acos(2 * v3 - 1);
    const r3 = 1.15 + (Math.random() - 0.5) * 0.08;
    vortex[i * 3] = r3 * Math.sin(ph3) * Math.cos(th3);
    vortex[i * 3 + 1] = r3 * Math.sin(ph3) * Math.sin(th3);
    vortex[i * 3 + 2] = r3 * Math.cos(ph3);
  }

  // Shape 1: crystal lattice (cube grid), padded with random points
  const side = Math.ceil(Math.cbrt(count));
  const spacing = 0.34;
  const half = ((side - 1) * spacing) / 2;
  let idx = 0;
  for (let a = 0; a < side && idx < count; a++) {
    for (let b = 0; b < side && idx < count; b++) {
      for (let c = 0; c < side && idx < count; c++) {
        crystal[idx * 3] = a * spacing - half + (Math.random() - 0.5) * 0.04;
        crystal[idx * 3 + 1] = b * spacing - half + (Math.random() - 0.5) * 0.04;
        crystal[idx * 3 + 2] = c * spacing - half + (Math.random() - 0.5) * 0.04;
        idx++;
      }
    }
  }
  while (idx < count) {
    crystal[idx * 3] = (Math.random() - 0.5) * side * spacing;
    crystal[idx * 3 + 1] = (Math.random() - 0.5) * side * spacing;
    crystal[idx * 3 + 2] = (Math.random() - 0.5) * side * spacing;
    idx++;
  }

  return { blob, crystal, clusters, vortex, clusterCenters };
}

/* ---------------- shaders for soft round particles ---------------- */

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (320.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;
  varying vec3 vColor;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.0, d);
    alpha *= alpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

/* ---------------- the particle field ---------------- */

function VibeParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const shapes = useMemo(() => generateShapes(PARTICLE_COUNT), []);

  const positions = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT * 3);
    a.set(shapes.blob);
    return a;
  }, [shapes]);

  const colors = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      a[i * 3] = COLOR_SAND.r;
      a[i * 3 + 1] = COLOR_SAND.g;
      a[i * 3 + 2] = COLOR_SAND.b;
    }
    return a;
  }, []);

  const sizes = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT);
    a.fill(2.2);
    return a;
  }, []);

  const clusterIndex = useMemo(() => {
    const a = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) a[i] = i % 3;
    return a;
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, colors, sizes]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    [],
  );

  // temp objects (avoid GC inside the frame loop)
  const baseColor = useMemo(() => new THREE.Color(), []);
  const hoverColor = useMemo(() => new THREE.Color(), []);
  const targetColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const p = vibeState.scrollProgress;
    // Section-anchored morph: each shape i is fully reached at anchor a[i],
    // where a is derived from the real hero/manifesto/features/cta centres.
    // Interpolate between consecutive anchors so each section shows its shape.
    const a = vibeState.shapeAnchors; // [a0..a3], strictly increasing, a3 = 1
    let idx = 0;
    for (let i = 0; i < 3; i++) {
      if (p >= a[i]) idx = i;
    }
    const segStart = a[idx];
    const segEnd = a[Math.min(idx + 1, 3)];
    const span = Math.max(0.0001, segEnd - segStart);
    let tRaw = (p - segStart) / span;
    tRaw = Math.max(0, Math.min(1, tRaw));
    // Hold the final shape a touch before the next anchor for clarity.
    const t = smoothstep(tRaw);
    const w = [0, 0, 0, 0];
    w[idx] = 1 - t;
    if (idx + 1 < 4) w[idx + 1] = t;

    const shapeArrs = [shapes.blob, shapes.crystal, shapes.clusters, shapes.vortex];
    // Phase colours: purple blob → yellow crystal → yellow clusters → purple glass.
    // Hover accent = purple (yellow clusters pop to purple on feature-card hover).
    const phaseColors = [COLOR_SAND, COLOR_SAGE, COLOR_SAGE, COLOR_TERRACOTTA];
    const hoverAccent = COLOR_TERRACOTTA;

    // base colour for this frame (shared by all non-hovered particles)
    baseColor.setRGB(0, 0, 0);
    for (let s = 0; s < 4; s++) {
      if (w[s] === 0) continue;
      baseColor.r += phaseColors[s].r * w[s];
      baseColor.g += phaseColors[s].g * w[s];
      baseColor.b += phaseColors[s].b * w[s];
    }
    hoverColor.copy(baseColor).lerp(hoverAccent, 0.75);

    const phase2Weight = w[2];
    const hovered = vibeState.hoveredFeature;
    const mouseInfluence = 1 - p;
    const mx = vibeState.mouseX;
    const my = vibeState.mouseY;

    const time = state.clock.elapsedTime;
    const damp = 1 - Math.pow(0.0009, Math.min(delta, 0.05));
    // Colours transition faster than positions so theme toggles feel snappy
    // (positions keep the slow organic morph; colours snap in ~0.3s).
    const colorDamp = 1 - Math.pow(0.02, Math.min(delta, 0.05));

    // vibe energy — fixed at a balanced mid-level (the interactive frequency
    // control was removed; this constant keeps the organic noise feel).
    const energyAmp = 1.25; // 0.5 + 0.5 * 1.5
    const energyNoise = 1.2; // 0.4 + 0.5 * 1.6

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const colAttr = geometry.attributes.aColor as THREE.BufferAttribute;
    const sizeAttr = geometry.attributes.aSize as THREE.BufferAttribute;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // target position = blended shapes
      let tx = 0,
        ty = 0,
        tz = 0;
      for (let s = 0; s < 4; s++) {
        if (w[s] === 0) continue;
        tx += shapeArrs[s][i * 3] * w[s];
        ty += shapeArrs[s][i * 3 + 1] * w[s];
        tz += shapeArrs[s][i * 3 + 2] * w[s];
      }

      // organic noise (phase 0)
      const noiseW = w[0];
      if (noiseW > 0) {
        tx += Math.sin(time * 0.6 + i * 0.11) * 0.18 * noiseW * energyNoise;
        ty += Math.cos(time * 0.45 + i * 0.13) * 0.18 * noiseW * energyNoise;
        tz += Math.sin(time * 0.7 + i * 0.07) * 0.18 * noiseW * energyNoise;
      }

      // pointer parallax
      tx += mx * mouseInfluence * 0.35;
      ty += my * mouseInfluence * 0.35;

      // hover effect on the relevant cluster in phase 2
      const ci = clusterIndex[i];
      let hoverBoost = 0;
      if (phase2Weight > 0 && hovered === ci) {
        hoverBoost = phase2Weight;
        const centre = shapes.clusterCenters[ci];
        const dx = tx - centre.x;
        const dy = ty - centre.y;
        const dz = tz - centre.z;
        const ang = time * 0.9;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        tx = centre.x + dx * cosA + dz * sinA;
        tz = centre.z - dx * sinA + dz * cosA;
        ty = centre.y + dy * 1.05;
        tx = centre.x + (tx - centre.x) * 1.18;
        ty = centre.y + (ty - centre.y) * 1.18;
        tz = centre.z + (tz - centre.z) * 1.18;
      }

      // vortex swirl during transition into phase 3
      const phase3Weight = w[3];
      if (phase3Weight > 0 && phase3Weight < 1) {
        const swirl = (1 - phase3Weight) * Math.PI * 3;
        const cosS = Math.cos(swirl);
        const sinS = Math.sin(swirl);
        const px = tx;
        const pz = tz;
        tx = px * cosS - pz * sinS;
        tz = px * sinS + pz * cosS;
        ty -= (1 - phase3Weight) * 1.2;
      }

      // lerp current → target
      const px0 = positions[i * 3];
      const py0 = positions[i * 3 + 1];
      const pz0 = positions[i * 3 + 2];
      positions[i * 3] = px0 + (tx - px0) * damp;
      positions[i * 3 + 1] = py0 + (ty - py0) * damp;
      positions[i * 3 + 2] = pz0 + (tz - pz0) * damp;

      // colour — uses the faster colorDamp so theme switches feel snappy
      targetColor.copy(hoverBoost > 0 ? hoverColor : baseColor);
      const cr0 = colors[i * 3];
      const cg0 = colors[i * 3 + 1];
      const cb0 = colors[i * 3 + 2];
      colors[i * 3] = cr0 + (targetColor.r - cr0) * colorDamp;
      colors[i * 3 + 1] = cg0 + (targetColor.g - cg0) * colorDamp;
      colors[i * 3 + 2] = cb0 + (targetColor.b - cb0) * colorDamp;

      // size
      let size = 2.1;
      if (phase3Weight > 0)
        size += Math.sin(time * 2.2 + i * 0.5) * 0.9 * phase3Weight * energyAmp;
      if (hoverBoost > 0) size += 1.8 * hoverBoost;
      if (w[1] > 0) size -= 0.3 * w[1];
      sizes[i] += (size - sizes[i]) * damp;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;

    // global rotation per phase
    if (pointsRef.current) {
      const rot = pointsRef.current.rotation;
      const targetY =
        time * 0.06 * w[0] * energyAmp +
        time * 0.12 * w[1] * energyAmp +
        time * 0.02 * w[2] +
        time * 0.16 * w[3] * energyAmp;
      rot.y += (targetY - rot.y) * 0.1;
      const targetX = my * 0.18 * w[0] + my * 0.05 * w[1];
      rot.x += (targetX - rot.x) * 0.08;
      const floatY = Math.sin(time * 0.5) * 0.08 * (w[0] + w[3]) * energyAmp;
      pointsRef.current.position.y += (floatY - pointsRef.current.position.y) * 0.05;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />
  );
}

/* ---------------- glassmorphic pulsing core (CTA phase) ---------------- */

function GlassCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#7331FF') },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
    }),
    [],
  );
  // Reusable target colour (avoid per-frame allocation).
  const glassTarget = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const p = vibeState.scrollProgress;
    // Fade the glass core in across the final segment (clusters → vortex),
    // anchored to the real CTA position via shapeAnchors.
    const a = vibeState.shapeAnchors;
    const startFade = a[2]; // clusters anchor — begin appearing as we leave it
    const fullFade = a[3]; // cta anchor — fully visible
    const vis = smoothstep((p - startFade) / Math.max(0.0001, fullFade - startFade));
    uniforms.uOpacity.value += (vis - uniforms.uOpacity.value) * 0.08;
    // Theme-aware glass colour: lifted terracotta at night for extra glow.
    glassTarget.set('#7331FF');
    (uniforms.uColor.value as THREE.Color).lerp(glassTarget, 0.06);
    uniforms.uTime.value = state.clock.elapsedTime;
    if (meshRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.04;
      const s = (0.9 + vis * 0.15) * pulse;
      meshRef.current.scale.setScalar(s);
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.visible = uniforms.uOpacity.value > 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.0, 64, 64]} />
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        vertexShader={/* glsl */ `
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
            float pulse = 0.5 + 0.5 * sin(uTime * 1.8);
            vec3 inner = uColor * 0.35;
            vec3 rim = mix(uColor, vec3(1.0, 0.92, 0.8), 0.4) + vec3(0.25);
            vec3 col = mix(inner, rim, fres);
            col += uColor * pulse * 0.15;
            float a = uOpacity * (0.18 + fres * 0.85);
            gl_FragColor = vec4(col, a);
          }
        `}
      />
    </mesh>
  );
}

/* ---------------- camera rig ---------------- */

function CameraRig() {
  useFrame((state) => {
    const p = vibeState.scrollProgress;
    const targetZ = 6.2 - p * 0.6 + (p > 0.5 && p < 0.75 ? 0.8 : 0);
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.05;
    state.camera.position.x += (vibeState.mouseX * 0.4 - state.camera.position.x) * 0.04;
    state.camera.position.y += (vibeState.mouseY * 0.25 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ---------------- exported Scene ---------------- */

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
      >
        <CameraRig />
        <VibeParticles />
        <GlassCore />
      </Canvas>
    </div>
  );
}
