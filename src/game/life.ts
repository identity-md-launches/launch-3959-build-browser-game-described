// Life that takes no side: shoals of small fish that part round the diver and
// bolt from the flare and the moray, and a manta that crosses the cove now and
// then, its shadow running over the sand. None of it can be herded or hurt.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BOULDERS, PEN_RADIUS, PEN_SPOTS, seabed, turnTo } from './layout';
import { merged, painted, taperTube } from './shapes';
import { makeRng, mantaTextures, scaleTextures } from './textures';

const SHOALS = [
  { x: 10, z: 20, round: 13, color: 0x9fd8e6, size: 0.82 },
  { x: -18, z: -6, round: 15, color: 0x5f8fe8, size: 0.7 },
  { x: 22, z: -14, round: 14, color: 0xb9a6e8, size: 0.76 },
  { x: -10, z: 38, round: 11, color: 0x8fe0c4, size: 0.66 },
];
const EACH = 26;

interface Fish { x: number; y: number; z: number; vx: number; vz: number; heading: number; offX: number; offZ: number; offY: number; phase: number; size: number; shoal: number; fright: number }

function fishGeometry(): THREE.BufferGeometry {
  const body = taperTube([[0, 0, 0.5], [0, 0.01, 0.28], [0, 0.02, 0], [0, 0, -0.32]], [0.03, 0.13, 0.15, 0.035], 8, 9, 2);
  body.scale(0.62, 1.15, 1);
  const fin = (points: Array<[number, number]>): THREE.BufferGeometry => {
    const s = new THREE.Shape(points.map(([a, b]) => new THREE.Vector2(a, b)));
    return new THREE.ShapeGeometry(s).rotateY(-Math.PI / 2);
  };
  // Laid along z: a forked tail, a back fin, and a pair of side fins that show from above.
  const tail = fin([[-0.28, 0], [-0.58, 0.2], [-0.48, 0], [-0.58, -0.2]]);
  const back = fin([[0.16, 0.13], [-0.02, 0.3], [-0.2, 0.09]]);
  const sides = [-1, 1].map((side) => {
    const g = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(side * 0.06, 0.16), new THREE.Vector2(side * 0.27, -0.04), new THREE.Vector2(side * 0.06, 0.02)]));
    return g.rotateX(Math.PI / 2);
  });
  return merged([painted(body, 0xb8c8d0, 0x5a7484), painted(tail, 0xffffff), painted(back, 0xffffff), ...sides.map((g) => painted(g, 0xffffff))]);
}

function mantaGeometry(): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(2, 1, 28, 12);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const across = p.getX(i);
    const along = p.getY(i) + 0.5;
    const a = Math.abs(across);
    // A swept wing: broad at the body, drawn back to a point.
    const front = 1.25 - Math.pow(a, 1.6) * 1.5 + (a > 0.1 && a < 0.2 ? 0.22 : 0);
    const rear = -0.85 + Math.pow(a, 0.75) * 0.62;
    const thick = Math.sin(along * Math.PI) * Math.pow(1 - a, 2) * 0.34;
    p.setXYZ(i, across * 2.9, thick, rear + (front - rear) * along);
  }
  g.computeVertexNormals();
  const tail = taperTube([[0, 0.02, -0.8], [0, 0.04, -1.8], [0, 0.02, -3]], [0.07, 0.03, 0.01], 6, 10);
  return merged([g, tail]);
}

const FLAP = `
#include <begin_vertex>
{
  float wing = pow(abs(position.x) / 2.9, 1.5);
  transformed.y += sin(uTime * 1.7 - abs(position.x) * 0.45 + position.z * 0.3) * wing * 1.15;
}`;

const WAG = `
#include <begin_vertex>
{
  float back = clamp(0.5 - position.z, 0.0, 1.1);
  transformed.x += sin(uTime * 13.0 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z - back * 4.0) * back * back * 0.17;
}`;

export class Life {
  private fish: Fish[] = [];
  private shoals: THREE.InstancedMesh;
  private manta: THREE.Mesh;
  private mantaWait = 9;
  private mantaX = 0;
  private mantaZ = 0;
  private mantaTurn = 0;
  private time = { value: 0 };
  private at = new THREE.Vector3();
  private spin = new THREE.Quaternion();
  private euler = new THREE.Euler();
  private scale = new THREE.Vector3();
  private matrix = new THREE.Matrix4();

  constructor(kit: Kit, scene: THREE.Scene) {
    const rand = makeRng(909);
    const time = this.time;
    const scales = scaleTextures(kit);
    const silver = new THREE.MeshStandardMaterial({ map: scales.map, bumpMap: scales.bump, bumpScale: 0.8, vertexColors: true, roughness: 0.28, metalness: 0.45, envMapIntensity: 2.4, side: THREE.DoubleSide, emissive: 0x16303a });
    const bend = (material: THREE.Material, key: string, code: string): void => {
      material.customProgramCacheKey = () => key;
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = time;
        shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', code);
      };
    };
    bend(silver, 'shoal', WAG);
    this.shoals = new THREE.InstancedMesh(fishGeometry(), silver, SHOALS.length * EACH);
    this.shoals.castShadow = true;
    this.shoals.frustumCulled = false;
    scene.add(this.shoals);
    const tone = new THREE.Color();
    SHOALS.forEach((s, shoal) => {
      for (let i = 0; i < EACH; i += 1) {
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * 3.1;
        const x = s.x + s.round + Math.cos(a) * r;
        const z = s.z + Math.sin(a) * r;
        this.shoals.setColorAt(this.fish.length, tone.set(s.color).multiplyScalar(0.8 + rand() * 0.45));
        this.fish.push({ x, z, y: seabed(x, z) + 3, vx: 0, vz: 0, heading: a, offX: Math.cos(a) * r * 1.35, offZ: Math.sin(a) * r, offY: 2.1 + rand() * 1.9, phase: rand() * 6.3, size: s.size * (0.8 + rand() * 0.45), shoal, fright: 0 });
      }
    });

    const hide = mantaTextures(kit);
    const skin = new THREE.MeshStandardMaterial({ map: hide.map, bumpMap: hide.bump, bumpScale: 1, roughness: 0.42, envMapIntensity: 1.6, side: THREE.DoubleSide });
    bend(skin, 'manta', FLAP);
    const cast = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    bend(cast, 'manta-cast', FLAP);
    this.manta = new THREE.Mesh(mantaGeometry(), skin);
    this.manta.customDepthMaterial = cast;
    this.manta.castShadow = true;
    this.manta.frustumCulled = false;
    this.manta.visible = false;
    scene.add(this.manta);
  }

  /** The flare, or anything loud: every fish within reach bolts. */
  startle(x: number, z: number, reach: number): void {
    for (const f of this.fish) {
      const d = Math.hypot(f.x - x, f.z - z) || 0.01;
      if (d > reach) continue;
      f.fright = 1.6;
      f.vx = ((f.x - x) / d) * 12;
      f.vz = ((f.z - z) / d) * 12;
    }
  }

  /** hunter is the moray when it is out. detail is 0 to 1. */
  update(dt: number, time: number, focus: THREE.Vector3, hunter: { x: number; z: number } | null, detail: number): void {
    this.time.value = time;
    const shown = Math.ceil(EACH * detail);
    this.fish.forEach((f, i) => {
      if (i % EACH >= shown) { this.shoals.setMatrixAt(i, this.matrix.makeScale(0, 0, 0)); return; }
      const s = SHOALS[f.shoal];
      const a = time * (0.13 + f.shoal * 0.017) + f.shoal * 1.9;
      const goX = s.x + Math.cos(a) * s.round + f.offX + Math.sin(time * 0.7 + f.phase) * 0.6;
      const goZ = s.z + Math.sin(a * 1.31) * s.round * 0.8 + f.offZ + Math.cos(time * 0.6 + f.phase) * 0.6;
      let wx = (goX - f.x) * 0.9;
      let wz = (goZ - f.z) * 0.9;
      let most = 3.6;
      const shy = (x: number, z: number, reach: number, push: number): void => {
        const dx = f.x - x;
        const dz = f.z - z;
        const d = Math.hypot(dx, dz) || 0.01;
        if (d > reach) return;
        const k = (1 - d / reach) * push;
        wx += (dx / d) * k;
        wz += (dz / d) * k;
        most = 8;
      };
      shy(focus.x, focus.z, 4.2, 16);
      if (hunter) shy(hunter.x, hunter.z, 6, 20);
      for (const b of BOULDERS) shy(b.x, b.z, b.r + 1, 12);
      for (const p of PEN_SPOTS) shy(p.x, p.z, PEN_RADIUS + 2, 14);
      const want = Math.hypot(wx, wz);
      if (want > most) { wx *= most / want; wz *= most / want; }
      f.fright = Math.max(0, f.fright - dt);
      const ease = Math.min(1, dt * (f.fright > 0 ? 0.8 : 3.2));
      f.vx += (wx - f.vx) * ease;
      f.vz += (wz - f.vz) * ease;
      f.x += f.vx * dt;
      f.z += f.vz * dt;
      f.y += (seabed(f.x, f.z) + f.offY - f.y) * Math.min(1, dt * 1.5);
      if (Math.hypot(f.vx, f.vz) > 0.15) f.heading = turnTo(f.heading, Math.atan2(f.vx, f.vz), dt * 7);
      this.spin.setFromEuler(this.euler.set(0, f.heading, Math.sin(time * 1.3 + f.phase) * 0.35));
      this.shoals.setMatrixAt(i, this.matrix.compose(this.at.set(f.x, f.y, f.z), this.spin, this.scale.setScalar(f.size)));
    });
    this.shoals.instanceMatrix.needsUpdate = true;
    this.glide(dt, focus);
  }

  private glide(dt: number, focus: THREE.Vector3): void {
    this.mantaWait -= dt;
    if (!this.manta.visible) {
      if (this.mantaWait > 0) return;
      // In from beyond the reef, on a line that passes well to one side of the diver.
      const a = Math.random() * Math.PI * 2;
      const side = (Math.random() < 0.5 ? -1 : 1) * (9 + Math.random() * 4);
      this.mantaTurn = a + Math.PI;
      this.mantaX = focus.x + Math.sin(a) * 58 + Math.cos(a) * side;
      this.mantaZ = focus.z + Math.cos(a) * 58 - Math.sin(a) * side;
      this.mantaWait = 21;
      this.manta.visible = true;
    }
    this.mantaX += Math.sin(this.mantaTurn) * dt * 5.6;
    this.mantaZ += Math.cos(this.mantaTurn) * dt * 5.6;
    // It keeps its distance, however the diver turns: it is there to be seen, not to hide the herd.
    const dx = this.mantaX - focus.x;
    const dz = this.mantaZ - focus.z;
    const off = Math.hypot(dx, dz) || 1;
    if (off < 13) { this.mantaX += (dx / off) * (13 - off) * Math.min(1, dt * 2.5); this.mantaZ += (dz / off) * (13 - off) * Math.min(1, dt * 2.5); }
    this.manta.position.set(this.mantaX, 7 + Math.sin(this.mantaWait * 0.5) * 0.6, this.mantaZ);
    this.manta.rotation.set(0, this.mantaTurn, Math.sin(this.mantaWait * 0.6) * 0.16);
    if (this.mantaWait <= 0) { this.manta.visible = false; this.mantaWait = 24 + Math.random() * 20; }
  }
}
