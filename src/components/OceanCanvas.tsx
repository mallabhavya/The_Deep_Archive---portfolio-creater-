import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface OceanCanvasProps {
  /** Normalized scroll depth: 0 = surface, 1 = deepest seabed */
  depthRef: React.MutableRefObject<number>;
  /** Normalized cursor position (-1 to 1) */
  cursorRef: React.MutableRefObject<{ x: number; y: number }>;
  /** Reduced rendering intensity when in Builder studio */
  subtle?: boolean;
}

const COLOR_STOPS: { stop: number; top: THREE.Color; bottom: THREE.Color; fog: THREE.Color }[] = [
  // Level 0 — Surface: Brightest light blue flooded with warm yellow sunlight
  { stop: 0.0, top: new THREE.Color('#7dd3fc'), bottom: new THREE.Color('#38bdf8'), fog: new THREE.Color('#5ec8f9') },
  // Level 1 — Sunlight Zone: Bright aqua light blue
  { stop: 0.16, top: new THREE.Color('#38bdf8'), bottom: new THREE.Color('#0d88cc'), fog: new THREE.Color('#1ea0e0') },
  // Level 2 — Azure Reef: Crisp medium cerulean blue
  { stop: 0.33, top: new THREE.Color('#0d88cc'), bottom: new THREE.Color('#055894'), fog: new THREE.Color('#076eb0') },
  // Level 3 — Twilight Zone: Rich cobalt blue
  { stop: 0.5, top: new THREE.Color('#055894'), bottom: new THREE.Color('#093262'), fog: new THREE.Color('#074278') },
  // Level 4 — Midnight Navy: Deep sapphire navy blue
  { stop: 0.67, top: new THREE.Color('#093262'), bottom: new THREE.Color('#061b3e'), fog: new THREE.Color('#07254e') },
  // Level 5 — Abyssal Navy: Very dark navy blue
  { stop: 0.84, top: new THREE.Color('#061b3e'), bottom: new THREE.Color('#040f28'), fog: new THREE.Color('#051432') },
  // Level 6 — Deep Seabed: Deepest dark navy blue
  { stop: 1.0, top: new THREE.Color('#040f28'), bottom: new THREE.Color('#020718'), fog: new THREE.Color('#030b1f') },
];

function samplePalette(t: number) {
  const clamped = Math.max(0, Math.min(1, t));
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    const a = COLOR_STOPS[i];
    const b = COLOR_STOPS[i + 1];
    if (clamped >= a.stop && clamped <= b.stop) {
      const f = (clamped - a.stop) / (b.stop - a.stop || 1);
      return {
        top: a.top.clone().lerp(b.top, f),
        bottom: a.bottom.clone().lerp(b.bottom, f),
        fog: a.fog.clone().lerp(b.fog, f),
      };
    }
  }
  const last = COLOR_STOPS[COLOR_STOPS.length - 1];
  return { top: last.top.clone(), bottom: last.bottom.clone(), fog: last.fog.clone() };
}

interface Creature {
  group: THREE.Group;
  speed: number;
  dir: number;
  baseY: number;
  phase: number;
  ampY: number;
  rangeX: number;
  tail?: THREE.Object3D;
  fins?: THREE.Object3D[];
  tentacles?: THREE.Object3D[];
  glow?: THREE.PointLight;
  kind: 'fish' | 'turtle' | 'manta' | 'jelly' | 'angler' | 'squid';
}

function makeFish(bodyHex: number, stripeHex: number, scale = 1, glowIntensity = 0): { group: THREE.Group; tail: THREE.Object3D } {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyHex,
    roughness: 0.35,
    metalness: 0.15,
    emissive: bodyHex,
    emissiveIntensity: glowIntensity,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), bodyMat);
  body.scale.set(1.8, 0.85, 0.55);
  g.add(body);

  const stripeMat = new THREE.MeshStandardMaterial({
    color: stripeHex,
    roughness: 0.4,
    emissive: stripeHex,
    emissiveIntensity: glowIntensity * 1.4,
  });
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.22, 12), stripeMat);
  stripe.rotation.z = Math.PI / 2;
  stripe.scale.set(1, 1, 0.68);
  g.add(stripe);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x050912 });
  const eyeGeo = new THREE.SphereGeometry(0.06, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(0.55, 0.1, 0.2);
  const eyeR = eyeL.clone();
  eyeR.position.z = -0.2;
  g.add(eyeL, eyeR);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-0.78, 0, 0);
  const tailGeo = new THREE.ConeGeometry(0.38, 0.62, 4);
  tailGeo.rotateZ(-Math.PI / 2);
  const tailMesh = new THREE.Mesh(tailGeo, stripeMat);
  tailMesh.scale.set(1, 1.05, 0.18);
  tailMesh.position.set(-0.26, 0, 0);
  tailPivot.add(tailMesh);
  g.add(tailPivot);

  g.scale.setScalar(scale);
  return { group: g, tail: tailPivot };
}

function makeTurtle(scale = 1): { group: THREE.Group; fins: THREE.Object3D[] } {
  const g = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color: 0x2c6e58, roughness: 0.65, metalness: 0.1 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0x5f9e7e, roughness: 0.5 });

  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), shellMat);
  shell.scale.set(1.25, 0.42, 0.95);
  g.add(shell);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), skinMat);
  head.position.set(1.28, -0.05, 0);
  head.scale.set(1.2, 0.85, 0.85);
  g.add(head);

  const finGeo = new THREE.BoxGeometry(0.95, 0.1, 0.36);
  const finL = new THREE.Group();
  finL.position.set(0.45, -0.05, 0.78);
  const finLMesh = new THREE.Mesh(finGeo, skinMat);
  finLMesh.position.set(-0.1, 0, 0.42);
  finLMesh.rotation.y = -0.35;
  finL.add(finLMesh);

  const finR = new THREE.Group();
  finR.position.set(0.45, -0.05, -0.78);
  const finRMesh = new THREE.Mesh(finGeo, skinMat);
  finRMesh.position.set(-0.1, 0, -0.42);
  finRMesh.rotation.y = 0.35;
  finR.add(finRMesh);

  g.add(finL, finR);
  g.scale.setScalar(scale);
  return { group: g, fins: [finL, finR] };
}

function makeManta(scale = 1): { group: THREE.Group; fins: THREE.Object3D[] } {
  const g = new THREE.Group();
  const topMat = new THREE.MeshStandardMaterial({
    color: 0x164e63,
    roughness: 0.45,
    metalness: 0.2,
    emissive: 0x0e7490,
    emissiveIntensity: 0.28,
    side: THREE.DoubleSide,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.9, 14, 10), topMat);
  body.scale.set(1.6, 0.2, 0.9);
  g.add(body);

  const wingGeo = new THREE.ConeGeometry(1.15, 2.4, 3);
  wingGeo.rotateX(Math.PI / 2);
  const wingL = new THREE.Group();
  wingL.position.set(0, 0, 0.6);
  const wlMesh = new THREE.Mesh(wingGeo, topMat);
  wlMesh.scale.set(0.75, 0.08, 1);
  wlMesh.position.set(-0.1, 0, 1.0);
  wingL.add(wlMesh);

  const wingR = new THREE.Group();
  wingR.position.set(0, 0, -0.6);
  const wrMesh = new THREE.Mesh(wingGeo, topMat);
  wrMesh.scale.set(0.75, 0.08, -1);
  wrMesh.position.set(-0.1, 0, -1.0);
  wingR.add(wrMesh);

  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.01, 2.6, 6), topMat);
  tail.rotation.z = Math.PI / 2;
  tail.position.set(-2.2, 0, 0);
  g.add(wingL, wingR, tail);
  g.scale.setScalar(scale);
  return { group: g, fins: [wingL, wingR] };
}

function makeJelly(colorHex: number, scale = 1): { group: THREE.Group; tentacles: THREE.Object3D[] } {
  const g = new THREE.Group();
  const bellMat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.56,
    roughness: 0.15,
    transmission: 0.35,
    side: THREE.DoubleSide,
  });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.72, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), bellMat);
  bell.scale.set(1, 0.85, 1);
  g.add(bell);

  const rimMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.48 });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), rimMat);
  core.position.set(0, 0.14, 0);
  g.add(core);

  const tentacles: THREE.Object3D[] = [];
  const tentMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.45 });
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(angle) * 0.35, 0.04, Math.sin(angle) * 0.35);
    const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.008, 2.0 + (i % 2) * 0.5, 6), tentMat);
    tMesh.position.y = -1.05;
    pivot.add(tMesh);
    g.add(pivot);
    tentacles.push(pivot);
  }
  g.scale.setScalar(scale);
  return { group: g, tentacles };
}

function makeAngler(scale = 1): { group: THREE.Group; tail: THREE.Object3D; glow: THREE.PointLight } {
  const g = new THREE.Group();
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0b172a, roughness: 0.65, metalness: 0.25 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.82, 16, 14), darkMat);
  body.scale.set(1.25, 0.92, 0.82);
  g.add(body);

  const finPivot = new THREE.Group();
  finPivot.position.set(-1.0, 0, 0);
  const tailGeo = new THREE.ConeGeometry(0.45, 0.72, 4);
  tailGeo.rotateZ(-Math.PI / 2);
  const tailMesh = new THREE.Mesh(tailGeo, darkMat);
  tailMesh.scale.set(1, 1, 0.16);
  tailMesh.position.x = -0.35;
  finPivot.add(tailMesh);
  g.add(finPivot);

  // Glowing stalk + esca lure
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.15, 6), darkMat);
  stalk.position.set(0.68, 0.72, 0);
  stalk.rotation.z = -0.82;
  g.add(stalk);

  const lureMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
  const lure = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), lureMat);
  lure.position.set(1.28, 0.92, 0);
  g.add(lure);

  const glow = new THREE.PointLight(0x38bdf8, 3.2, 8);
  glow.position.copy(lure.position);
  g.add(glow);

  // Tiny teeth hints
  const toothMat = new THREE.MeshBasicMaterial({ color: 0xcbd5e1 });
  for (let i = -2; i <= 2; i++) {
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 4), toothMat);
    tooth.position.set(0.95, -0.22, i * 0.11);
    tooth.rotation.z = Math.PI * 0.08;
    g.add(tooth);
  }

  g.scale.setScalar(scale);
  return { group: g, tail: finPivot, glow };
}

function makeSquid(colorHex: number, scale = 1): { group: THREE.Group; tentacles: THREE.Object3D[] } {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.7,
    transparent: true,
    opacity: 0.72,
    roughness: 0.25,
  });
  const mantle = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.75, 12), mat);
  mantle.rotation.z = -Math.PI / 2;
  mantle.position.x = 0.55;
  g.add(mantle);

  const tentacles: THREE.Object3D[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(-0.28, Math.sin(a) * 0.22, Math.cos(a) * 0.22);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.01, 1.35, 6), mat);
    arm.rotation.z = Math.PI / 2;
    arm.position.x = -0.65;
    pivot.add(arm);
    g.add(pivot);
    tentacles.push(pivot);
  }
  g.scale.setScalar(scale);
  return { group: g, tentacles };
}

export const OceanCanvas: React.FC<OceanCanvasProps> = ({ depthRef, cursorRef, subtle = false }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // Graceful CSS gradient fallback when WebGL is unavailable
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#082b5c', 0.016);

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 160);
    camera.position.set(0, 0, 16);

    // Volumetric 3D golden-yellow god rays anchored near upper ocean
    const raysGroup = new THREE.Group();
    const rayMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0.22 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uOpacity;
        void main() {
          float edge = sin(vUv.x * 3.14159);
          float fade = smoothstep(0.0, 0.88, vUv.y);
          float wave = 0.72 + 0.28 * sin(uTime * 0.8 + vUv.x * 6.0);
          float alpha = pow(edge, 1.8) * fade * wave * uOpacity;
          gl_FragColor = vec4(1.0, 0.94, 0.62, alpha);
        }
      `,
    });
    for (let i = 0; i < 8; i++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(3.2 + (i % 3) * 1.4, 34), rayMat);
      ray.position.set(-16 + i * 4.6, 8, -10 - (i % 3) * 4);
      ray.rotation.z = -0.22 + (i % 2) * 0.08;
      raysGroup.add(ray);
    }
    scene.add(raysGroup);

    // Lights
    const ambient = new THREE.AmbientLight(0x7fd8f5, 0.95);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xdff9ff, 1.45);
    sunLight.position.set(6, 18, 12);
    scene.add(sunLight);

    // Interactive warm lantern light following red starfish cursor in dark navy zones
    const cursorLight = new THREE.PointLight(0xfb7185, 1.1, 24);
    cursorLight.position.set(0, 0, 10);
    scene.add(cursorLight);

    // Marine snow & rising bubble particle field
    const particleCount = subtle ? 180 : 420;
    const pPos = new Float32Array(particleCount * 3);
    const pSpeed = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 42;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 2;
      pSpeed[i] = 0.008 + Math.random() * 0.028;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xbaf2ff,
      size: subtle ? 0.09 : 0.14,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Separate sea-life layer groups mapped to vertical world Y depth (0 -> -110)
    const LAYER_DEPTH = 110;
    const creatures: Creature[] = [];

    const addCreature = (
      built: { group: THREE.Group; tail?: THREE.Object3D; fins?: THREE.Object3D[]; tentacles?: THREE.Object3D[]; glow?: THREE.PointLight },
      kind: Creature['kind'],
      y: number,
      z: number,
      dir: number,
      speed: number,
      ampY = 0.8,
      rangeX = 20
    ) => {
      built.group.position.set((Math.random() - 0.5) * 28, y, z);
      built.group.rotation.y = dir === 1 ? 0 : Math.PI;
      scene.add(built.group);
      creatures.push({
        group: built.group,
        tail: built.tail,
        fins: built.fins,
        tentacles: built.tentacles,
        glow: built.glow,
        kind,
        dir,
        speed,
        baseY: y,
        ampY,
        rangeX,
        phase: Math.random() * Math.PI * 2,
      });
    };

    // Layer 1 (Sunlight Zone: y -10 to -26): Clownfish, Blue Tangs & Sea Turtles
    for (let i = 0; i < 6; i++) {
      addCreature(makeFish(0xf97316, 0xffffff, 0.55 + Math.random() * 0.25), 'fish', -10 - Math.random() * 14, -4 - Math.random() * 8, i % 2 === 0 ? 1 : -1, 0.04 + Math.random() * 0.025, 0.65);
    }
    for (let i = 0; i < 4; i++) {
      addCreature(makeFish(0x0284c7, 0xfacc15, 0.52 + Math.random() * 0.2), 'fish', -13 - Math.random() * 12, -5 - Math.random() * 8, i % 2 === 0 ? -1 : 1, 0.048, 0.75);
    }
    addCreature(makeTurtle(1.05), 'turtle', -16, -8, 1, 0.022, 0.9, 22);
    addCreature(makeTurtle(0.75), 'turtle', -22, -12, -1, 0.018, 0.7, 22);

    // Layer 2 (Upper Twilight Reef: y -28 to -46): Manta Rays & Reef Butterflyfish
    addCreature(makeManta(1.25), 'manta', -33, -9, 1, 0.028, 1.0, 24);
    addCreature(makeManta(0.9), 'manta', -42, -12, -1, 0.024, 0.85, 24);
    for (let i = 0; i < 7; i++) {
      addCreature(makeFish(i % 2 === 0 ? 0x2dd4bf : 0xfde047, 0x0f172a, 0.45 + Math.random() * 0.25, 0.25), 'fish', -29 - Math.random() * 16, -4 - Math.random() * 9, i % 2 === 0 ? 1 : -1, 0.05 + Math.random() * 0.025, 0.8);
    }

    // Layer 3 (Twilight Zone: y -48 to -66): Bioluminescent Moon Jellyfish & Lanternfish
    const jellyColors = [0x818cf8, 0x67e8f9, 0xc084fc, 0x93c5fd];
    for (let i = 0; i < 6; i++) {
      addCreature(makeJelly(jellyColors[i % jellyColors.length], 0.7 + Math.random() * 0.45), 'jelly', -49 - Math.random() * 16, -4 - Math.random() * 9, 1, 0.012 + Math.random() * 0.01, 1.35, 18);
    }
    for (let i = 0; i < 6; i++) {
      addCreature(makeFish(0x38bdf8, 0x1e1b4b, 0.36, 1.1), 'fish', -51 - Math.random() * 15, -3 - Math.random() * 7, i % 2 === 0 ? -1 : 1, 0.055, 0.9);
    }

    // Layer 4 (Midnight Zone: y -68 to -86): Anglerfish & Glowing Comb Jellies
    addCreature(makeAngler(1.1), 'angler', -74, -6, 1, 0.018, 0.65, 20);
    addCreature(makeAngler(0.82), 'angler', -82, -10, -1, 0.016, 0.55, 20);
    for (let i = 0; i < 4; i++) {
      addCreature(makeJelly(0x38bdf8, 0.62), 'jelly', -69 - Math.random() * 16, -6 - Math.random() * 8, -1, 0.014, 1.2, 18);
    }

    // Layer 5 (Abyssal Zone: y -88 to -102): Deep-Sea Glowing Squids
    addCreature(makeSquid(0xc084fc, 1.15), 'squid', -93, -7, 1, 0.032, 1.1, 21);
    addCreature(makeSquid(0x38bdf8, 0.88), 'squid', -99, -11, -1, 0.028, 1.0, 21);

    // Layer 6 (Seabed: y -108 to -122): Sculpted ocean floor sand + glowing hydrothermal corals
    const seabedGroup = new THREE.Group();
    const sandGeo = new THREE.PlaneGeometry(76, 46, 36, 20);
    sandGeo.rotateX(-Math.PI / 2);
    const sAttr = sandGeo.attributes.position;
    for (let i = 0; i < sAttr.count; i++) {
      const x = sAttr.getX(i);
      const z = sAttr.getZ(i);
      sAttr.setY(i, Math.sin(x * 0.22) * 0.85 + Math.cos(z * 0.28) * 0.65);
    }
    sandGeo.computeVertexNormals();
    const sandMat = new THREE.MeshStandardMaterial({
      color: 0x0b1f44,
      roughness: 0.92,
      metalness: 0.08,
      emissive: 0x061330,
      emissiveIntensity: 0.7,
    });
    const seabed = new THREE.Mesh(sandGeo, sandMat);
    seabed.position.set(0, -117.5, -8);
    seabedGroup.add(seabed);

    // Warm hydrothermal glow beacon on the seabed center
    const seabedGlow = new THREE.PointLight(0xfbbf24, 5.5, 28);
    seabedGlow.position.set(0, -113.5, -4);
    seabedGroup.add(seabedGlow);

    const coralColors = [0x2dd4bf, 0x38bdf8, 0xf59e0b, 0xc084fc];
    for (let i = 0; i < 16; i++) {
      const cColor = coralColors[i % coralColors.length];
      const coralMat = new THREE.MeshStandardMaterial({
        color: cColor,
        emissive: cColor,
        emissiveIntensity: 0.85,
        roughness: 0.4,
      });
      const h = 1.1 + Math.random() * 2.2;
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, h, 7), coralMat);
      const x = (i - 7.5) * 2.7 + (Math.random() - 0.5) * 1.4;
      const z = -4 - Math.random() * 14;
      stalk.position.set(x, -117.2 + h * 0.48, z);
      stalk.rotation.z = (Math.random() - 0.5) * 0.3;
      seabedGroup.add(stalk);
    }
    scene.add(seabedGroup);

    const handleResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let smoothDepth = depthRef.current;
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothDepth += (depthRef.current - smoothDepth) * 0.095;
      const pal = samplePalette(smoothDepth);
      const lightLevel = Math.max(0.05, 1.0 - smoothDepth * 0.96);

      // Update camera depth & subtle mouse parallax
      const targetCamY = -smoothDepth * LAYER_DEPTH;
      camera.position.y += (targetCamY + cursorRef.current.y * 0.7 - camera.position.y) * 0.08;
      camera.position.x += (cursorRef.current.x * 1.35 - camera.position.x) * 0.06;
      camera.lookAt(cursorRef.current.x * 0.4, camera.position.y - 0.2, 0);

      // Gently shift fog tint to match the underlying continuous CSS depth gradient
      (scene.fog as THREE.FogExp2).color.copy(pal.fog);
      (scene.fog as THREE.FogExp2).density = 0.014 + smoothDepth * 0.012;

      ambient.intensity = 0.25 + lightLevel * 0.95;
      sunLight.intensity = 0.14 + lightLevel * 1.45;
      rayMat.uniforms.uTime.value = t;
      rayMat.uniforms.uOpacity.value = Math.max(0, (1 - smoothDepth * 2.0)) * 0.28;

      // Stone cursor lantern grows stronger as ocean gets darker
      cursorLight.position.set(cursorRef.current.x * 11, camera.position.y + cursorRef.current.y * 6.5, 8);
      cursorLight.intensity = 0.8 + smoothDepth * 4.2;

      // Particles float upward continuously around camera
      particles.position.y = camera.position.y;
      const posArr = pGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += pSpeed[i];
        posArr[i * 3] += Math.sin(t * 0.6 + i) * 0.004;
        if (posArr[i * 3 + 1] > 14) {
          posArr[i * 3 + 1] = -14;
        }
      }
      pGeo.attributes.position.needsUpdate = true;
      pMat.opacity = subtle ? 0.35 : 0.42 + smoothDepth * 0.28;
      pMat.color.setHex(smoothDepth > 0.55 ? 0x67e8f9 : 0xe0f2fe);

      // Animate all sea creatures smoothly
      for (const c of creatures) {
        c.group.position.x += c.speed * c.dir;
        c.group.position.y = c.baseY + Math.sin(t * 1.15 + c.phase) * c.ampY;
        if (c.group.position.x > c.rangeX) c.group.position.x = -c.rangeX;
        if (c.group.position.x < -c.rangeX) c.group.position.x = c.rangeX;

        if (c.tail) {
          c.tail.rotation.y = Math.sin(t * (c.kind === 'angler' ? 4.5 : 8.5) + c.phase) * 0.42;
        }
        if (c.fins) {
          const flap = Math.sin(t * (c.kind === 'manta' ? 2.4 : 3.2) + c.phase) * 0.38;
          c.fins[0].rotation.x = flap;
          c.fins[1].rotation.x = -flap;
        }
        if (c.tentacles) {
          const pulse = 1 + Math.sin(t * 2.2 + c.phase) * 0.14;
          if (c.kind === 'jelly') {
            c.group.scale.y = c.group.scale.x * (0.9 + Math.sin(t * 2.2 + c.phase) * 0.1);
            c.tentacles.forEach((ten, idx) => {
              ten.rotation.z = Math.sin(t * 2.6 + idx + c.phase) * 0.18;
            });
          } else {
            c.tentacles.forEach((ten, idx) => {
              ten.rotation.y = Math.sin(t * 3.8 + idx + c.phase) * 0.25;
            });
          }
          void pulse;
        }
        if (c.glow) {
          c.glow.intensity = 2.6 + Math.sin(t * 3.4 + c.phase) * 0.9;
        }
      }

      if (renderer) renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [depthRef, cursorRef, subtle]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
};
