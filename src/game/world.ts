// The cove: seabed, reef wall, boulders, coral, the kelp forest, the moray's
// den, shafts of light and every lamp that is not carried by something alive.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BOULDERS, DEN, KELP_GROVES, kelpAt, PEN_RADIUS, PEN_SPOTS, seabed, START } from './layout';
import { sea, type SeaUniforms } from './shading';
import { grassGeometry, kelpGeometry, merged, painted, rockGeometry, taperTube } from './shapes';
import { causticTexture, coralTextures, kelpTextures, makeRng, rockTextures, sandTextures, shaftTexture } from './textures';

export interface World {
  uniforms: SeaUniforms;
  /** focus is where the diver is. turn is 0 in slack water and 1 as the tide turns. */
  update(dt: number, time: number, focus: THREE.Vector3, turn: number): void;
}

/** Light from the surface above and the dark below, for everything that reflects. */
function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const count = dome.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const t = Math.pow(Math.max(0, dome.attributes.position.getY(i) / 40 + 0.5), 2);
    colors[i * 3] = 0.02 + t * 0.3;
    colors[i * 3 + 1] = 0.06 + t * 0.95;
    colors[i * 3 + 2] = 0.1 + t * 1.05;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const bright = new THREE.MeshBasicMaterial();
  bright.color.setRGB(5, 6, 5);
  const spot = new THREE.Mesh(new THREE.SphereGeometry(3, 12, 8), bright);
  spot.position.set(5, 15, -5);
  scene.add(spot);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.05).texture;
  generator.dispose();
  return texture;
}

export function buildWorld(kit: Kit, scene: THREE.Scene): World {
  const rand = makeRng(4107);
  const detail = kit.quality === 'high' ? 1 : kit.quality === 'medium' ? 0.7 : 0.45;
  const uniforms: SeaUniforms = {
    uTime: { value: 0 },
    uFocus: { value: new THREE.Vector3(START.x, 3, START.z) },
    uCaustic: { value: causticTexture(kit) },
    uCausticLight: { value: new THREE.Color(0.5, 0.88, 0.95) },
    uSurge: { value: 0 },
  };

  // ---- water and light -----------------------------------------------------
  const slackWater = new THREE.Color(0x07323f);
  const turnedWater = new THREE.Color(0x1a2348);
  const water = slackWater.clone();
  const wanted = new THREE.Color();
  const fog = new THREE.FogExp2(slackWater.getHex(), 0.0165);
  scene.fog = fog;
  scene.background = water;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.42;
  scene.add(new THREE.HemisphereLight(0x6fb6d2, 0x14242e, 0.72));
  const sun = new THREE.DirectionalLight(0xc4e6f2, 1.55);
  sun.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -30;
  sun.shadow.camera.right = 30;
  sun.shadow.camera.top = 30;
  sun.shadow.camera.bottom = -30;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 90;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.06;
  scene.add(sun, sun.target);

  // ---- materials -----------------------------------------------------------
  const sand = sandTextures(kit);
  sand.map.repeat.set(26, 26);
  sand.bump.repeat.set(26, 26);
  const sandMaterial = sea(new THREE.MeshStandardMaterial({ map: sand.map, bumpMap: sand.bump, bumpScale: 2.4, roughness: 0.92, vertexColors: true }), uniforms, { caustics: true });
  const stone = rockTextures(kit);
  const rockMaterial = sea(new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: stone.bump, bumpScale: 3, roughness: 0.86 }), uniforms, { caustics: true });
  const polyps = coralTextures(kit);
  const coralMaterial = sea(new THREE.MeshStandardMaterial({ map: polyps.map, bumpMap: polyps.bump, bumpScale: 1.6, roughness: 0.7, vertexColors: true, side: THREE.DoubleSide }), uniforms, { caustics: true });
  const blade = kelpTextures(kit);
  const kelpMaterial = sea(new THREE.MeshStandardMaterial({
    map: blade.map, bumpMap: blade.bump, bumpScale: 1, roughness: 0.5, vertexColors: true, side: THREE.DoubleSide, emissive: 0x1c2608,
  }), uniforms, { sway: true, thin: true });
  const kelpDepth = sea(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }), uniforms, { sway: true });

  const spin = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const matrix = (x: number, y: number, z: number, turn: number, sx: number, sy: number, sz: number, lean = 0): THREE.Matrix4 =>
    new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), spin.setFromEuler(euler.set(lean, turn, lean * 0.7)), new THREE.Vector3(sx, sy, sz));
  const tint = new THREE.Color();
  const place = (geometry: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], colors: THREE.Color[] | null, cast: boolean): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(geometry, material, Math.max(1, matrices.length));
    mesh.count = matrices.length;
    matrices.forEach((m, i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, colors ? colors[i] : tint.setScalar(0.7 + rand() * 0.45));
    });
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  };
  /** A random spot between two distances from a point. */
  const around = (x: number, z: number, near: number, far: number): { x: number; z: number } => {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(near * near + rand() * (far * far - near * near));
    return { x: x + Math.cos(a) * r, z: z + Math.sin(a) * r };
  };

  // ---- seabed --------------------------------------------------------------
  const bed = new THREE.PlaneGeometry(210, 210, 150, 150);
  bed.rotateX(-Math.PI / 2);
  const bp = bed.attributes.position;
  const bedColors = new Float32Array(bp.count * 3);
  for (let i = 0; i < bp.count; i += 1) {
    const x = bp.getX(i);
    const z = bp.getZ(i);
    bp.setY(i, seabed(x, z));
    // Darker and greener under the kelp, bare and pale in the lanes, rock-dark up the wall.
    const weed = kelpAt(x, z);
    const wall = Math.min(1, Math.max(0, (Math.hypot(x, z) - 51) / 7));
    const vary = 0.86 + rand() * 0.2;
    bedColors[i * 3] = (0.52 - weed * 0.28 - wall * 0.22) * vary;
    bedColors[i * 3 + 1] = (0.62 - weed * 0.24 - wall * 0.24) * vary;
    bedColors[i * 3 + 2] = (0.72 - weed * 0.38 - wall * 0.22) * vary;
  }
  bed.setAttribute('color', new THREE.BufferAttribute(bedColors, 3));
  bed.computeVertexNormals();
  const ground = new THREE.Mesh(bed, sandMaterial);
  ground.receiveShadow = true;
  scene.add(ground);

  // ---- rock ----------------------------------------------------------------
  const rocks = [rockGeometry(3), rockGeometry(8), rockGeometry(15)];
  const pebbles: THREE.Matrix4[] = [];
  const rockSets: THREE.Matrix4[][] = rocks.map(() => []);
  const setRock = (x: number, z: number, r: number, sink: number, tall = 1): void => {
    const set = r < 1 ? pebbles : rockSets[Math.floor(rand() * rocks.length)];
    set.push(matrix(x, seabed(x, z) + r * tall * (0.5 - sink), z, rand() * 6.3, r * (0.9 + rand() * 0.2), r * tall, r * (0.9 + rand() * 0.2), (rand() - 0.5) * 0.4));
  };
  for (const b of BOULDERS) {
    setRock(b.x, b.z, b.r, 0.15);
    for (let i = 0; i < 4; i += 1) { const s = around(b.x, b.z, b.r, b.r * 1.35); setRock(s.x, s.z, 0.3 + rand() * 0.6, 0.1); }
  }
  // The reef wall, broken where the den is.
  for (let i = 0; i < 84; i += 1) {
    const a = (i / 84) * Math.PI * 2 + (rand() - 0.5) * 0.05;
    for (const ring of [53.5, 60, 68]) {
      const r = ring + (rand() - 0.5) * 3;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - DEN.x, z - DEN.z) < 5.4) continue;
      setRock(x, z, ring < 55 ? 1.5 + rand() * 1.7 : 2.6 + rand() * 2.6, 0.2, 0.8 + rand() * 0.5);
    }
  }
  for (let i = 0; i < 90; i += 1) { const s = around(0, 0, 0, 50); setRock(s.x, s.z, 0.15 + rand() * 0.35, 0.1); }
  // The den: an arch of rock around a hole in the wall.
  const denYaw = Math.atan2(DEN.x, DEN.z);
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 8) * Math.PI;
    const side = Math.cos(a) * 3.1;
    const x = DEN.x + Math.cos(denYaw) * side + Math.sin(denYaw) * 1.4;
    const z = DEN.z - Math.sin(denYaw) * side + Math.cos(denYaw) * 1.4;
    rockSets[i % 3].push(matrix(x, seabed(DEN.x, DEN.z) + Math.sin(a) * 2.9 + 0.3, z, rand() * 6.3, 1.5, 1.25, 1.5, rand()));
  }
  rocks.forEach((g, i) => place(g, rockMaterial, rockSets[i], null, true));
  place(rockGeometry(22, 9, 6), rockMaterial, pebbles, null, true);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(2.6, 28), new THREE.MeshStandardMaterial({ color: 0x020507, roughness: 1, map: stone.map }));
  hole.position.set(DEN.x + Math.sin(denYaw) * 1.7, seabed(DEN.x, DEN.z) + 1.3, DEN.z + Math.cos(denYaw) * 1.7);
  hole.rotation.y = denYaw + Math.PI;
  scene.add(hole);

  // ---- coral ---------------------------------------------------------------
  const branches: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 9; i += 1) {
    const a = i * 2.4;
    const out = 0.25 + (i % 3) * 0.22;
    branches.push(painted(taperTube([[0, 0, 0], [Math.cos(a) * out * 0.5, 0.4, Math.sin(a) * out * 0.5], [Math.cos(a + 0.3) * out, 0.75 + (i % 4) * 0.14, Math.sin(a + 0.3) * out]], [0.1, 0.075, 0.05], 6, 5, 3), 0x8a5a5a, 0xffffff));
  }
  const tubes: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 6; i += 1) {
    const h = 0.5 + ((i * 7) % 5) * 0.18;
    const pipe = new THREE.LatheGeometry([new THREE.Vector2(0.09, 0), new THREE.Vector2(0.15, h * 0.6), new THREE.Vector2(0.2, h), new THREE.Vector2(0.15, h), new THREE.Vector2(0.1, h * 0.5)], 12);
    pipe.translate(Math.cos(i * 1.9) * 0.3, 0, Math.sin(i * 1.9) * 0.3);
    tubes.push(painted(pipe, 0x6a5a7a, 0xffffff));
  }
  const brain = rockGeometry(29, 14, 9);
  brain.scale(0.6, 0.5, 0.6);
  const corals = [merged(branches), merged(tubes), painted(brain, 0xa0a0a0, 0xffffff)];
  const coralSets: THREE.Matrix4[][] = corals.map(() => []);
  const coralColors: THREE.Color[][] = corals.map(() => []);
  const shades = [[0xe0705a, 0xd8558a, 0xe89a4c], [0xb888d8, 0xe0c060, 0x68b8c0], [0x8fae5a, 0xc87a60, 0x9a86b8]];
  const setCoral = (s: { x: number; z: number }): void => {
    const kind = Math.floor(rand() * corals.length);
    const size = 0.7 + rand() * 1.1;
    coralSets[kind].push(matrix(s.x, seabed(s.x, s.z) - 0.05, s.z, rand() * 6.3, size, size, size));
    coralColors[kind].push(new THREE.Color(shades[kind][Math.floor(rand() * 3)]));
  };
  for (const b of BOULDERS) for (let i = 0; i < 9; i += 1) setCoral(around(b.x, b.z, b.r, b.r * 1.8));
  for (let i = 0; i < 150 * detail; i += 1) setCoral(around(0, 0, 47, 54));
  // Behind each pen, never in front of its mouth.
  for (const p of PEN_SPOTS) for (let i = 0; i < 12; i += 1) { const s = around(p.x, p.z, PEN_RADIUS + 1.2, PEN_RADIUS + 2.6); if (Math.hypot(s.x, s.z) > Math.hypot(p.x, p.z) - 2) setCoral(s); }
  corals.forEach((g, i) => place(g, coralMaterial, coralSets[i], coralColors[i], true));

  // ---- kelp ----------------------------------------------------------------
  const plants = [kelpGeometry(5, 26), kelpGeometry(6, 22), kelpGeometry(7, 30)];
  const plantSets: THREE.Matrix4[][] = plants.map(() => []);
  const setPlant = (x: number, z: number, h: number): void => {
    const wide = 0.75 + rand() * 0.45;
    plantSets[Math.floor(rand() * plants.length)].push(matrix(x, seabed(x, z) - 0.1, z, rand() * 6.3, wide, h, wide));
  };
  for (const g of KELP_GROVES) {
    const amount = Math.round(g.r * g.r * 0.95 * detail);
    for (let i = 0; i < amount; i += 1) {
      const s = around(g.x, g.z, 0, g.r);
      setPlant(s.x, s.z, 4.2 + rand() * 4.4 * (1 - (Math.hypot(s.x - g.x, s.z - g.z) / g.r) * 0.5));
    }
  }
  for (let i = 0; i < 260 * detail; i += 1) {
    const s = around(0, 0, 53, 66);
    if (Math.hypot(s.x - DEN.x, s.z - DEN.z) > 6) setPlant(s.x, s.z, 4 + rand() * 4);
  }
  plants.forEach((g, i) => { place(g, kelpMaterial, plantSets[i], null, true).customDepthMaterial = kelpDepth; });
  // Low weed in the lanes, so the sand is never bare.
  const weeds: THREE.Matrix4[] = [];
  for (let i = 0; i < 520 * detail; i += 1) {
    const s = around(0, 0, 0, 52);
    if (PEN_SPOTS.some((p) => Math.hypot(s.x - p.x, s.z - p.z) < PEN_RADIUS + 0.6)) continue;
    const wide = 0.9 + rand() * 0.9;
    weeds.push(matrix(s.x, seabed(s.x, s.z) - 0.05, s.z, rand() * 6.3, wide, 0.8 + rand() * 0.9, wide));
  }
  place(grassGeometry(9, 13), kelpMaterial, weeds, null, false);

  // ---- shafts of light -----------------------------------------------------
  const shaftMaterial = new THREE.MeshBasicMaterial({ map: shaftTexture(kit), color: 0x3c8a80, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const shafts: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i += 1) {
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(5 + rand() * 6, 34), shaftMaterial);
    const s = around(0, 0, 12, 54);
    shaft.position.set(s.x, 14, s.z);
    shaft.rotation.set(0, rand() * 3.1, 0.24);
    scene.add(shaft);
    shafts.push(shaft);
  }

  return {
    uniforms,
    update(dt, time, focus, turn) {
      uniforms.uTime.value = time;
      uniforms.uFocus.value.copy(focus);
      uniforms.uSurge.value += (turn - uniforms.uSurge.value) * Math.min(1, dt);
      water.lerp(wanted.copy(slackWater).lerp(turnedWater, turn), Math.min(1, dt * 1.5));
      fog.color.copy(water);
      sun.intensity = 1.55 - turn * 0.6;
      uniforms.uCausticLight.value.setRGB(0.5 - turn * 0.15, 0.88 - turn * 0.45, 0.95 - turn * 0.2);
      sun.target.position.set(focus.x, 0, focus.z);
      sun.position.set(focus.x + 14, 44, focus.z - 16);
      shafts.forEach((s, i) => { s.rotation.z = 0.24 + Math.sin(time * 0.17 + i) * 0.06; });
      shaftMaterial.opacity = 0.17 + Math.sin(time * 0.4) * 0.04;
    },
  };
}
