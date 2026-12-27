// The jellyfish. They do not hunt: they drift with the tide and sting whatever
// they touch. A stung seahorse hangs numb until the diver brushes it awake. The
// wake of a kick shoves them along, a flare lights them up so that they sting
// further, and a moray that strikes into one is stung as well.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PEN_RADIUS, PEN_SPOTS, REACH, RULES, seabed } from './layout';
import { bellTextures, glowTexture, makeRng } from './textures';

export interface Jelly {
  live: boolean;
  x: number; z: number;
  vx: number; vz: number;
  /** Where it is drifting to. */
  toX: number; toZ: number;
  /** Seconds left of being lit by a flare. */
  lit: number;
  /** 0 to 1: how far it has come in. */
  shown: number;
  phase: number;
}

const MOST = 8;
const ARMS = 9;

function bellGeometry(): THREE.BufferGeometry {
  const rim: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i += 1) {
    const t = i / 14;
    rim.push(new THREE.Vector2(Math.max(0.001, Math.sin(t * 1.75) * 1.02), Math.cos(t * 1.75) * 0.82));
  }
  for (const [r, y] of [[0.86, -0.2], [0.6, 0.02], [0.3, 0.16], [0.001, 0.2]]) rim.push(new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(rim, 32);
  // Scalloped edge, and ribs that show from above.
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const out = Math.hypot(p.getX(i), p.getZ(i));
    const k = 1 + Math.cos(a * 8) * 0.075 * out;
    p.setXYZ(i, p.getX(i) * k, p.getY(i) + Math.cos(a * 16) * 0.025 * out, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
}

/** Ribbons that hang and trail. y runs from 0 at the bell to -1 at the tip. */
function armGeometry(): THREE.BufferGeometry {
  const rand = makeRng(515);
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let arm = 0; arm < ARMS; arm += 1) {
    const a = (arm / ARMS) * Math.PI * 2;
    const r = arm % 3 === 0 ? 0.25 : 0.72;
    const wide = arm % 3 === 0 ? 0.13 : 0.045;
    const long = 0.7 + rand() * 0.5;
    const first = positions.length / 3;
    for (let i = 0; i <= 10; i += 1) {
      const t = i / 10;
      const out = r + t * 0.8;
      for (const side of [-1, 1]) {
        positions.push(Math.cos(a) * out - Math.sin(a) * wide * side * (1 - t * 0.7), -t * long, Math.sin(a) * out + Math.cos(a) * wide * side * (1 - t * 0.7));
        uvs.push(side < 0 ? 0 : 1, t);
      }
      if (i < 10) { const o = first + i * 2; index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

export class Jellies {
  readonly list: Jelly[] = [];
  private bell: THREE.InstancedMesh;
  private arms: THREE.InstancedMesh;
  private pool: THREE.InstancedMesh;
  private edge: THREE.InstancedMesh;
  private time = { value: 0 };
  private matrix = new THREE.Matrix4();
  private spin = new THREE.Quaternion();
  private euler = new THREE.Euler();
  private at = new THREE.Vector3();
  private scale = new THREE.Vector3();
  private tint = new THREE.Color();
  private rand = makeRng(77);

  constructor(kit: Kit, scene: THREE.Scene) {
    const skin = bellTextures(kit);
    const flesh = new THREE.MeshStandardMaterial({ color: 0xc8b4ff, map: skin.map, bumpMap: skin.bump, bumpScale: 1.2, roughness: 0.22, envMapIntensity: 2.2, emissive: 0xa070ff, emissiveMap: skin.map, emissiveIntensity: 1.5, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false });
    const ribbon = new THREE.MeshStandardMaterial({ color: 0xd8b8ff, map: skin.map, roughness: 0.5, emissive: 0xa060ff, emissiveIntensity: 0.7, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false });
    const time = this.time;
    ribbon.customProgramCacheKey = () => 'jelly-arms';
    ribbon.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
#include <begin_vertex>
{
  float k = -position.y;
  float phase = instanceMatrix[3].x * 0.7 + position.x * 2.0;
  transformed.x += sin(uTime * 1.9 + phase - k * 4.0) * k * 0.34;
  transformed.z += cos(uTime * 1.6 + phase - k * 3.4) * k * 0.34;
}`);
    };
    const make = (g: THREE.BufferGeometry, m: THREE.Material, order: number): THREE.InstancedMesh => {
      const mesh = new THREE.InstancedMesh(g, m, MOST);
      mesh.frustumCulled = false;
      mesh.renderOrder = order;
      scene.add(mesh);
      return mesh;
    };
    this.arms = make(armGeometry(), ribbon, 1);
    this.bell = make(bellGeometry(), flesh, 2);
    this.bell.castShadow = true;
    this.pool = make(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x8a5cff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }), 1);
    this.edge = make(new THREE.RingGeometry(0.95, 1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xa884ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }), 1);
    for (let i = 0; i < MOST; i += 1) {
      this.list.push({ live: false, x: 0, z: 0, vx: 0, vz: 0, toX: 0, toZ: 0, lit: 0, shown: 0, phase: i * 1.9 });
      this.bell.setColorAt(i, this.tint.set(0xffffff));
      this.arms.setColorAt(i, this.tint);
      this.pool.setColorAt(i, this.tint);
      this.edge.setColorAt(i, this.tint);
    }
  }

  reset(): void {
    this.rand = makeRng(77);
    for (const j of this.list) { j.live = false; j.shown = 0; j.lit = 0; }
  }

  get count(): number { return this.list.filter((j) => j.live).length; }

  /** Have this many in the cove. New ones come in from the edge, out of the diver's way. */
  bring(amount: number, awayX: number, awayZ: number): void {
    for (const j of this.list) {
      if (this.count >= Math.min(MOST, amount)) return;
      if (j.live) continue;
      let a = this.rand() * Math.PI * 2;
      for (let tries = 0; tries < 8 && Math.hypot(Math.cos(a) * 42 - awayX, Math.sin(a) * 42 - awayZ) < 26; tries += 1) a = this.rand() * Math.PI * 2;
      j.live = true;
      j.x = Math.cos(a) * 42;
      j.z = Math.sin(a) * 42;
      j.vx = 0; j.vz = 0; j.lit = 0; j.shown = 0;
      this.aim(j);
    }
  }

  private aim(j: Jelly): void {
    const a = this.rand() * Math.PI * 2;
    const r = 6 + this.rand() * 28;
    j.toX = Math.cos(a) * r;
    j.toZ = Math.sin(a) * r;
  }

  reach(j: Jelly): number { return RULES.jellyReach * (j.lit > 0 ? RULES.jellyLit : 1); }

  /** The first one whose sting reaches a point, or null. */
  touching(x: number, z: number, pad = 0): Jelly | null {
    for (const j of this.list) if (j.live && j.shown > 0.7 && Math.hypot(j.x - x, j.z - z) < this.reach(j) + pad) return j;
    return null;
  }

  /** The wake of a kick. Returns how many it moved. */
  shove(x: number, z: number, wayX: number, wayZ: number): number {
    let moved = 0;
    for (const j of this.list) {
      if (!j.live) continue;
      const dx = j.x - x;
      const dz = j.z - z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d > 5) continue;
      j.vx = (dx / d) * 9 + wayX * 2;
      j.vz = (dz / d) * 9 + wayZ * 2;
      moved += 1;
    }
    return moved;
  }

  /** The flare. Returns how many it lit. */
  light(x: number, z: number, reach: number): number {
    let n = 0;
    for (const j of this.list) if (j.live && Math.hypot(j.x - x, j.z - z) < reach) { j.lit = 5; n += 1; }
    return n;
  }

  update(dt: number, time: number, currentX: number, currentZ: number): void {
    this.time.value = time;
    for (const j of this.list) {
      if (!j.live) continue;
      j.shown = Math.min(1, j.shown + dt * 0.5);
      j.lit = Math.max(0, j.lit - dt);
      const dx = j.toX - j.x;
      const dz = j.toZ - j.z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d < 3) this.aim(j);
      // They swim in pulses and otherwise go where the water goes.
      const beat = 0.55 + Math.max(0, Math.sin(time * 1.9 + j.phase)) * 1.1;
      const wantX = (dx / d) * beat + currentX * 0.7;
      const wantZ = (dz / d) * beat + currentZ * 0.7;
      const ease = Math.min(1, dt * 1.1);
      j.vx += (wantX - j.vx) * ease;
      j.vz += (wantZ - j.vz) * ease;
      j.x += j.vx * dt;
      j.z += j.vz * dt;
      for (const p of PEN_SPOTS) {
        const px = j.x - p.x;
        const pz = j.z - p.z;
        const away = Math.hypot(px, pz) || 0.01;
        const wall = PEN_RADIUS + 3.4;
        if (away < wall) { j.x = p.x + (px / away) * wall; j.z = p.z + (pz / away) * wall; if (Math.hypot(j.toX - p.x, j.toZ - p.z) < wall + 2 || away < wall - 0.05) j.toX += (pz / away) * dt * 14; }
      }
      const out = Math.hypot(j.x, j.z);
      if (out > REACH) { j.x *= REACH / out; j.z *= REACH / out; this.aim(j); }
    }
  }

  draw(time: number, reducedMotion: boolean): void {
    this.list.forEach((j, i) => {
      const size = j.live ? 0.001 + j.shown : 0;
      const floor = seabed(j.x, j.z);
      const beat = Math.sin(time * 1.9 + j.phase);
      const lit = Math.min(1, j.lit);
      const throb = lit > 0 && !reducedMotion ? 1 + Math.sin(time * 17) * 0.05 : 1;
      const w = size * (1.32 - beat * 0.13) * (1 + lit * 0.35) * throb;
      this.at.set(j.x, floor + 3.1 + beat * 0.2, j.z);
      this.spin.setFromEuler(this.euler.set(j.vz * 0.09, time * 0.1 + j.phase, -j.vx * 0.09));
      this.matrix.compose(this.at, this.spin, this.scale.set(w, size * (1.3 + beat * 0.16), w));
      this.bell.setMatrixAt(i, this.matrix);
      this.matrix.compose(this.at, this.spin, this.scale.set(w, size * 2.2, w));
      this.arms.setMatrixAt(i, this.matrix);
      this.spin.identity();
      const reach = this.reach(j) * size;
      this.matrix.compose(this.at.set(j.x, floor + 0.3, j.z), this.spin, this.scale.set(reach * 3, 1, reach * 3));
      this.pool.setMatrixAt(i, this.matrix);
      this.matrix.compose(this.at.set(j.x, floor + 0.45, j.z), this.spin, this.scale.set(reach, 1, reach));
      this.edge.setMatrixAt(i, this.matrix);
      this.tint.setScalar(1 + lit * 2.2);
      this.bell.setColorAt(i, this.tint);
      this.arms.setColorAt(i, this.tint);
      this.pool.setColorAt(i, this.tint);
      this.edge.setColorAt(i, this.tint);
    });
    for (const mesh of [this.bell, this.arms, this.pool, this.edge]) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}
