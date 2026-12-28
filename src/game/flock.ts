// The seahorses. They keep loose company, drift with the tide, back away from
// a diver who swims at them, come to the chime, and bolt from the flare and
// the moray. Only one the shepherd has stirred will go into a pen. They come in
// a wave at a time, and one that a jellyfish has stung hangs numb until the
// diver brushes it awake.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BOULDERS, HERD_WAVES, kelpAt, PEN_RADIUS, PEN_TAKES, REACH, RULES, seabed } from './layout';
import { netPush, type Pen } from './pens';
import { sea, type SeaUniforms } from './shading';
import { merged, painted, taperTube } from './shapes';
import { glowTexture, ringTextures } from './textures';

export type HorseState = 'away' | 'free' | 'penned' | 'held' | 'gone';

export interface Horse {
  state: HorseState;
  x: number; y: number; z: number;
  vx: number; vz: number;
  heading: number;
  /** Seconds left of following the chime. */
  called: number;
  /** Seconds left of bolting. */
  panic: number;
  /** Seconds left of having been stirred by the shepherd. */
  stirred: number;
  /** Seconds left of being numb from a sting. */
  numb: number;
  /** 0 to 1: how far it has come in. */
  shown: number;
  pen: number;
  slot: number;
  phase: number;
  size: number;
  glow: number;
}

export interface FlockContext {
  diverX: number;
  diverZ: number;
  /** False on the title and end screens: nothing is herded and nothing is penned. */
  playing: boolean;
  /** Something to bolt from, or null. */
  threat: { x: number; z: number } | null;
  currentX: number;
  currentZ: number;
  pens: Pen[];
  /** The diver is holding the lantern up. */
  lure: boolean;
  /** Where the jellyfish are, to swim round. */
  jellies: ReadonlyArray<{ x: number; z: number; live: boolean }>;
  /** True where a jellyfish's sting reaches. */
  stings(x: number, z: number): boolean;
  stung(horse: Horse): void;
  woke(horse: Horse): void;
  penned(horse: Horse, pen: Pen): void;
}

const WAVE = RULES.herd / HERD_WAVES.length;

const NUMB = new THREE.Color(0x6a4cd0);
const COLORS = [0xffb23e, 0xff8a4a, 0xffd36a, 0xff6f7d];

function horseGeometry(): THREE.BufferGeometry {
  const pale = 0xffffff;
  const deep = 0x8a5a48;
  const parts: THREE.BufferGeometry[] = [];
  parts.push(painted(taperTube(
    [[0, 0.72, 0.16], [0, 0.6, -0.04], [0, 0.34, -0.02], [0, 0.06, 0.12], [0, -0.24, 0.02], [0, -0.5, -0.1], [0, -0.72, -0.02], [0, -0.74, 0.16], [0, -0.6, 0.2], [0, -0.54, 0.1]],
    [0.13, 0.13, 0.17, 0.23, 0.15, 0.095, 0.07, 0.052, 0.036, 0.018], 12, 34, 5), deep, pale));
  const head = new THREE.SphereGeometry(0.17, 14, 10);
  head.scale(0.82, 0.95, 1.15);
  head.translate(0, 0.78, 0.22);
  parts.push(painted(head, pale));
  parts.push(painted(taperTube([[0, 0.76, 0.32], [0, 0.71, 0.48], [0, 0.66, 0.66]], [0.085, 0.052, 0.07], 9, 6), pale));
  for (const [x, y, z, h] of [[0, 1.02, 0.14, 0.2], [0.07, 0.97, 0.2, 0.13], [-0.07, 0.97, 0.2, 0.13], [0, 0.95, 0.04, 0.13]]) {
    const spike = new THREE.ConeGeometry(0.035, h, 5);
    spike.translate(x, y, z);
    parts.push(painted(spike, pale));
  }
  // Fins: one on the back, one behind each cheek.
  const fin = (w: number, h: number): THREE.BufferGeometry => {
    const s = new THREE.Shape();
    s.moveTo(0, -h / 2); s.quadraticCurveTo(-w * 1.3, -h * 0.4, -w, h * 0.1); s.quadraticCurveTo(-w * 0.7, h * 0.6, 0, h / 2); s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false });
  };
  const back = fin(0.26, 0.46);
  back.rotateY(-Math.PI / 2);
  back.translate(0, 0.16, -0.08);
  parts.push(painted(back, 0xd8d8d8));
  for (const side of [-1, 1]) {
    const cheek = fin(0.17, 0.2);
    cheek.rotateY(side > 0 ? Math.PI - 0.5 : 0.5);
    cheek.translate(side * 0.1, 0.64, 0.1);
    parts.push(painted(cheek, 0xe8e8e8));
    const eye = new THREE.SphereGeometry(0.045, 8, 6);
    eye.translate(side * 0.125, 0.81, 0.29);
    parts.push(painted(eye, 0x060404));
  }
  return merged(parts);
}

export class Flock {
  readonly horses: Horse[] = [];
  private mesh: THREE.InstancedMesh;
  private halo: THREE.InstancedMesh;
  private light: THREE.PointLight;
  private tones: THREE.Color[] = [];
  private matrix = new THREE.Matrix4();
  private lift = new THREE.Vector3();
  private ahead = new THREE.Vector3();
  private side = new THREE.Vector3();
  private scale = new THREE.Vector3();
  private tint = new THREE.Color();
  /** Somewhere besides kelp that hides a seahorse from the moray. */
  cover: (x: number, z: number) => boolean = () => false;

  constructor(kit: Kit, scene: THREE.Scene, uniforms: SeaUniforms) {
    const rings = ringTextures(kit);
    const material = sea(new THREE.MeshStandardMaterial({ map: rings.map, bumpMap: rings.bump, bumpScale: 1.4, roughness: 0.42, vertexColors: true, emissive: 0xffffff, emissiveMap: rings.map, emissiveIntensity: 0.8 }), uniforms, { glow: true });
    this.mesh = new THREE.InstancedMesh(horseGeometry(), material, RULES.herd);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    const haloMaterial = new THREE.MeshBasicMaterial({ map: glowTexture(kit), transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false });
    // Two for each: a soft ball of light around it, and the pool it throws on the sand.
    this.halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), haloMaterial, RULES.herd * 2);
    this.halo.frustumCulled = false;
    this.halo.renderOrder = 4;
    scene.add(this.halo);
    this.light = new THREE.PointLight(0xffa850, 0, 18, 1.6);
    scene.add(this.light);
    for (let i = 0; i < RULES.herd; i += 1) {
      const tone = new THREE.Color(COLORS[(i * 7) % COLORS.length]);
      this.tones.push(tone);
      this.mesh.setColorAt(i, tone);
      this.halo.setColorAt(i * 2, tone);
      this.halo.setColorAt(i * 2 + 1, tone);
      this.horses.push({ state: 'free', x: 0, y: 0, z: 0, vx: 0, vz: 0, heading: 0, called: 0, panic: 0, stirred: 0, numb: 0, shown: 0, pen: -1, slot: 0, phase: i * 1.7, size: 0.92 + ((i * 5) % 7) * 0.035, glow: 1 });
    }
    this.reset();
  }

  reset(): void {
    this.horses.forEach((h, i) => {
      const n = i % WAVE;
      const spot = HERD_WAVES[Math.floor(i / WAVE)][Math.floor(n / 3)];
      const a = ((n % 3) / 3) * Math.PI * 2 + i;
      h.state = 'away';
      h.numb = 0; h.shown = 0;
      h.x = spot.x + Math.cos(a) * 1.8;
      h.z = spot.z + Math.sin(a) * 1.8;
      h.y = seabed(h.x, h.z) + 1.7;
      h.vx = 0; h.vz = 0; h.heading = a;
      h.called = 0; h.panic = 0; h.stirred = 0; h.pen = -1; h.slot = 0; h.glow = 1;
    });
  }

  /** Bring in one wave, counted from 0. Returns the seahorses that came. */
  bring(wave: number): Horse[] {
    const came = this.horses.slice(wave * WAVE, (wave + 1) * WAVE).filter((h) => h.state === 'away');
    for (const h of came) { h.state = 'free'; h.shown = 0; h.glow = 2.4; }
    return came;
  }

  /** The net is open: the last few in slip out through the mouth. Returns them. */
  escape(index: number, pen: Pen, amount: number): Horse[] {
    const out = this.horses.filter((h) => h.state === 'penned' && h.pen === index).sort((a, b) => b.slot - a.slot).slice(0, amount);
    out.forEach((h, i) => {
      const a = pen.mouth + (i - (out.length - 1) / 2) * 0.5;
      h.state = 'free';
      h.pen = -1;
      h.x = pen.x + Math.sin(a) * (PEN_RADIUS + 1.4);
      h.z = pen.z + Math.cos(a) * (PEN_RADIUS + 1.4);
      h.vx = Math.sin(a) * 6;
      h.vz = Math.cos(a) * 6;
      h.panic = 1.4;
      h.stirred = 0;
      h.called = 0;
      h.glow = 2.6;
    });
    return out;
  }

  count(state: HorseState): number {
    let n = 0;
    for (const h of this.horses) if (h.state === state) n += 1;
    return n;
  }

  /** Ring the chime. The nearest few follow. Returns how many. */
  call(x: number, z: number): number {
    const far = (h: Horse): number => Math.hypot(h.x - x, h.z - z);
    const near = this.horses.filter((h) => h.state === 'free' && h.numb <= 0 && far(h) < RULES.chimeReach).sort((a, b) => far(a) - far(b)).slice(0, RULES.chimeHolds);
    for (const h of near) {
      h.called = RULES.chimeTime;
      h.panic = 0;
      h.stirred = 14;
      h.glow = 1.9;
    }
    return near.length;
  }

  /** Frighten everything near a point. */
  scatter(x: number, z: number, reach: number, seconds: number): void {
    for (const h of this.horses) {
      const d = Math.hypot(h.x - x, h.z - z);
      if (h.state !== 'free' || h.numb > 0 || d > reach) continue;
      h.panic = seconds;
      h.called = 0;
      h.vx = ((h.x - x) / (d || 1)) * 7;
      h.vz = ((h.z - z) / (d || 1)) * 7;
    }
  }

  update(dt: number, time: number, c: FlockContext): void {
    for (const h of this.horses) {
      if (h.state === 'gone' || h.state === 'held' || h.state === 'away') continue;
      h.shown = Math.min(1, h.shown + dt * 0.8);
      h.called = Math.max(0, h.called - dt);
      h.panic = Math.max(0, h.panic - dt);
      h.stirred = Math.max(0, h.stirred - dt);
      h.glow += (1 - h.glow) * Math.min(1, dt * 1.2);
      if (h.state === 'penned') this.rest(h, dt, time, c.pens[h.pen]);
      else if (h.numb > 0) this.hang(h, dt, c);
      else this.roam(h, dt, time, c);
      const bob = h.numb > 0 ? -0.7 : Math.sin(time * 1.6 + h.phase) * 0.22;
      h.y += (seabed(h.x, h.z) + 1.75 + bob - h.y) * Math.min(1, dt * 5);
      const speed = Math.hypot(h.vx, h.vz);
      if (speed > 0.25) {
        let d = (Math.atan2(h.vx, h.vz) - h.heading) % (Math.PI * 2);
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        h.heading += d * Math.min(1, dt * (2 + speed));
      }
    }
  }

  private rest(h: Horse, dt: number, time: number, pen: Pen): void {
    const a = (h.slot / RULES.penHolds) * Math.PI * 2 + time * 0.22;
    const r = h.slot === 0 ? 0.6 : 2.5;
    const wantX = pen.x + Math.cos(a) * r - h.x;
    const wantZ = pen.z + Math.sin(a) * r - h.z;
    const ease = Math.min(1, dt * 2);
    h.vx += (wantX * 1.2 - h.vx) * ease;
    h.vz += (wantZ * 1.2 - h.vz) * ease;
    h.x += h.vx * dt;
    h.z += h.vz * dt;
  }

  /** Numb: it hangs in the water and goes where the tide takes it. */
  private hang(h: Horse, dt: number, c: FlockContext): void {
    h.numb = Math.max(0, h.numb - dt);
    const ease = Math.min(1, dt * 2);
    h.vx += (c.currentX * 0.5 - h.vx) * ease;
    h.vz += (c.currentZ * 0.5 - h.vz) * ease;
    h.x += h.vx * dt;
    h.z += h.vz * dt;
    this.contain(h, c);
    if (!c.playing || Math.hypot(h.x - c.diverX, h.z - c.diverZ) > 2.1) return;
    h.numb = 0;
    h.glow = 2.4;
    h.stirred = 9;
    c.woke(h);
  }

  private roam(h: Horse, dt: number, time: number, c: FlockContext): void {
    // Its own slow wandering, and the pull of the tide.
    let wx = Math.sin(time * 0.31 + h.phase * 2.1) * 0.55 + c.currentX;
    let wz = Math.cos(time * 0.27 + h.phase * 1.7) * 0.55 + c.currentZ;
    let most = 1.4;
    let company = 0;
    let cx = 0;
    let cz = 0;
    for (const o of this.horses) {
      if (o === h || o.state !== 'free') continue;
      const dx = o.x - h.x;
      const dz = o.z - h.z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d < 1.7) { const k = (1.7 - d) * 2.4; wx -= (dx / d) * k; wz -= (dz / d) * k; }
      if (d < 8) { company += 1; cx += dx; cz += dz; wx += o.vx * 0.05; wz += o.vz * 0.05; }
    }
    if (company > 0) { wx += (cx / company) * 0.16; wz += (cz / company) * 0.16; }

    if (c.playing) {
      const dx = h.x - c.diverX;
      const dz = h.z - c.diverZ;
      const d = Math.hypot(dx, dz) || 0.01;
      if (c.lure && d < RULES.lureReach && h.panic <= 0) { h.called = Math.max(h.called, 0.4); h.stirred = 9; h.glow = Math.max(h.glow, 1.5); }
      if (c.stings(h.x, h.z)) { h.numb = 14; h.called = 0; h.panic = 0; h.glow = 2.2; c.stung(h); return; }
      // Left to itself it swims round a jellyfish. One that is following looks only at the light.
      if (h.called <= 0) for (const j of c.jellies) {
        const jx = h.x - j.x;
        const jz = h.z - j.z;
        const away = Math.hypot(jx, jz) || 0.01;
        if (j.live && away < 4.6) { wx += (jx / away) * (4.6 - away) * 2.2; wz += (jz / away) * (4.6 - away) * 2.2; most = Math.max(most, 2.6); }
      }
      if (h.called > 0) {
        // Come to the bell, but keep a body's length off it.
        const k = d > 2.8 ? Math.min(6.4, (d - 2.8) * 2.2 + 1) : -1.2;
        wx -= (dx / d) * k;
        wz -= (dz / d) * k;
        most = 6.3;
      } else if (d < 7) {
        const k = 1 - d / 7;
        wx += (dx / d) * (1.4 + k * 6);
        wz += (dz / d) * (1.4 + k * 6);
        most = 2.6 + k * 4;
        h.stirred = 9;
      }
      if (c.threat) {
        const tx = h.x - c.threat.x;
        const tz = h.z - c.threat.z;
        const t = Math.hypot(tx, tz) || 0.01;
        if (t < 7) { wx += (tx / t) * (7 - t) * 1.6; wz += (tz / t) * (7 - t) * 1.6; most = Math.max(most, 4.6); h.called = Math.min(h.called, 0.3); }
      }
    }
    if (h.panic > 0) most = 7;

    // A pen with room draws in whatever has been herded to its mouth.
    c.pens.forEach((pen, index) => {
      const dx = pen.x - h.x;
      const dz = pen.z - h.z;
      const d = Math.hypot(dx, dz);
      if (!c.playing || !pen.lit || pen.closed || h.stirred <= 0 || d > PEN_RADIUS + 6.5) return;
      if (d < PEN_TAKES) {
        h.state = 'penned';
        h.pen = index;
        h.slot = pen.count;
        h.called = 0;
        h.glow = 3;
        c.penned(h, pen);
        return;
      }
      let off = (Math.atan2(-dx, -dz) - pen.mouth) % (Math.PI * 2);
      if (off > Math.PI) off -= Math.PI * 2;
      if (off < -Math.PI) off += Math.PI * 2;
      if (Math.abs(off) < 1) {
        const k = 1.5 + (1 - (d - PEN_RADIUS) / 7) * 3.4;
        wx += (dx / d) * k;
        wz += (dz / d) * k;
        most = Math.max(most, 4);
      } else if (h.called > 0 && Math.hypot(pen.x - c.diverX, pen.z - c.diverZ) < PEN_RADIUS + 1) {
        // The diver is inside and it is behind the net: it goes round to the mouth.
        const way = off > 0 ? -1 : 1;
        wx = (-dz / d) * way * 5 - (dx / d) * 0.6;
        wz = (dx / d) * way * 5 - (dz / d) * 0.6;
      }
    });
    if (h.state !== 'free') return;

    const out = Math.hypot(h.x, h.z);
    if (out > REACH - 5) { const k = (out - (REACH - 5)) * 1.3; wx -= (h.x / out) * k; wz -= (h.z / out) * k; }
    const want = Math.hypot(wx, wz);
    if (want > most) { wx *= most / want; wz *= most / want; }
    const ease = Math.min(1, dt * (h.panic > 0 ? 1.2 : 3.6));
    h.vx += (wx - h.vx) * ease;
    h.vz += (wz - h.vz) * ease;
    h.x += h.vx * dt;
    h.z += h.vz * dt;
    this.contain(h, c);
  }

  /** Keeps it out of rock and nets and inside the cove. */
  private contain(h: Horse, c: FlockContext): void {
    for (const b of BOULDERS) {
      const dx = h.x - b.x;
      const dz = h.z - b.z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d < b.r + 0.6) { h.x = b.x + (dx / d) * (b.r + 0.6); h.z = b.z + (dz / d) * (b.r + 0.6); }
    }
    for (const pen of c.pens) { const at = netPush(pen, h.x, h.z, h.stirred > 0); if (at) { h.x = at.x; h.z = at.z; } }
    const far = Math.hypot(h.x, h.z);
    if (far > REACH) { h.x *= REACH / far; h.z *= REACH / far; }
  }

  /** True when kelp is thick enough around it to hide it from the moray, or it is in a vent's bubbles. */
  hidden(h: Horse): boolean {
    return kelpAt(h.x, h.z) > 0.55 || this.cover(h.x, h.z);
  }

  /** Put every seahorse where it is now. They lean so that their side, not their crown, is what the camera sees. */
  draw(time: number, camera: THREE.Camera, diver: THREE.Vector3): void {
    this.lift.set(0, 1, 0).applyQuaternion(camera.quaternion).lerp(new THREE.Vector3(0, 1, 0), 0.3).normalize();
    let near = 0;
    let lx = 0;
    let lz = 0;
    this.horses.forEach((h, i) => {
      if (h.state === 'gone' || h.state === 'away') {
        this.matrix.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(i, this.matrix);
        this.halo.setMatrixAt(i * 2, this.matrix);
        this.halo.setMatrixAt(i * 2 + 1, this.matrix);
        return;
      }
      const flutter = Math.sin(time * 9 + h.phase) * 0.05;
      this.ahead.set(Math.sin(h.heading + flutter), 0, Math.cos(h.heading + flutter));
      this.side.crossVectors(this.lift, this.ahead).normalize();
      this.ahead.crossVectors(this.side, this.lift).normalize();
      this.matrix.makeBasis(this.side, this.lift, this.ahead);
      this.scale.setScalar(1.25 * h.size * (0.05 + h.shown * 0.95));
      this.matrix.scale(this.scale).setPosition(h.x, h.y, h.z);
      this.mesh.setMatrixAt(i, this.matrix);
      const pulse = 1 + Math.sin(time * 2.2 + h.phase) * 0.1;
      this.matrix.makeRotationFromQuaternion(camera.quaternion);
      this.scale.setScalar(3.3 * pulse * (0.8 + h.glow * 0.25) * h.shown);
      this.matrix.scale(this.scale).setPosition(h.x, h.y, h.z);
      this.halo.setMatrixAt(i * 2, this.matrix);
      this.matrix.makeRotationX(-Math.PI / 2);
      this.scale.setScalar((h.state === 'penned' ? 3.2 : 5.4) * pulse * h.shown);
      this.matrix.scale(this.scale).setPosition(h.x, seabed(h.x, h.z) + 0.25, h.z);
      this.halo.setMatrixAt(i * 2 + 1, this.matrix);
      this.tint.copy(this.tones[i]).multiplyScalar(0.55 + h.glow * 0.45);
      if (h.numb > 0) this.tint.lerp(NUMB, 0.8);
      this.mesh.setColorAt(i, this.tint);
      this.halo.setColorAt(i * 2, this.tint);
      this.halo.setColorAt(i * 2 + 1, this.tint);
      if (h.state === 'free' && Math.hypot(h.x - diver.x, h.z - diver.z) < 16) { near += 1; lx += h.x; lz += h.z; }
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.halo.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    if (this.halo.instanceColor) this.halo.instanceColor.needsUpdate = true;
    // One real light stands in for the glow of the ones near the diver.
    if (near > 0) {
      const x = lx / near;
      const z = lz / near;
      this.light.position.lerp(this.ahead.set(x, seabed(x, z) + 4.4, z), 0.12);
    }
    this.light.intensity += (Math.min(5, near) * 4.2 - this.light.intensity) * 0.08;
  }
}
