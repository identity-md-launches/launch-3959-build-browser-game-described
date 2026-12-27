// The moray. It waits in its den, slides out along the reef, picks the
// seahorse furthest from help, coils (that is the warning), and strikes. What
// it catches it carries home, and until it gets there the diver can make it
// let go: with the flare, or by kicking into it. A kick into it as it coils
// breaks the strike. A jellyfish in the way of the strike leaves it stunned. As
// the tide turns it gives up on strays and rams the nets of the full pens.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BOULDERS, DEN, PEN_RADIUS, RULES, seabed, turnTo } from './layout';
import type { Flock, Horse } from './flock';
import type { Jellies } from './jelly';
import type { Pen } from './pens';
import { taperTube } from './shapes';
import { eelTextures, spotTexture } from './textures';

export type EelMood = 'den' | 'prowl' | 'coil' | 'strike' | 'carry' | 'recoil' | 'flee' | 'slip' | 'stun';

export interface EelContext {
  diverX: number;
  diverZ: number;
  diverKicking: boolean;
  /** 1 at the start, more with each pen closed. */
  pace: number;
  flock: Flock;
  pens: Pen[];
  jellies: Jellies;
  /** False at the very start: it stays in its den. */
  awake: boolean;
  /** The tide is turning: it goes for the nets. */
  ramming: boolean;
}

export interface EelEvents {
  leaves(): void;
  coils(atDiver: boolean, atPen: boolean): void;
  strikes(): void;
  catches(horse: Horse): void;
  drops(horse: Horse): void;
  eats(horse: Horse): void;
  bites(fromX: number, fromZ: number): boolean;
  /** The diver kicked into it as it coiled. */
  parried(): void;
  /** It ran into a jellyfish. */
  stung(): void;
  rams(pen: Pen): void;
}

const LINKS = 40;
const LINK = 0.23;
const SIDES = 12;
const denYaw = Math.atan2(DEN.x, DEN.z);

export class Eel {
  mood: EelMood = 'den';
  x = DEN.x;
  z = DEN.z;
  held: Horse | null = null;
  /** 1 as it coils to strike, for the warning ring. */
  warning = 0;
  private y = 0;
  private heading = denYaw + Math.PI;
  private wait = 0;
  private rest = 0;
  private rethink = 0;
  private prey: Horse | null = null;
  private atDiver = false;
  /** Which pen it means to ram, or -1. */
  private net = -1;
  private lastNet = -1;
  private grudge = 0;
  private heardFor = 0;
  private heardX = 0;
  private heardZ = 0;
  private speed = 0;
  private wave = 0;
  private group = new THREE.Group();
  private head = new THREE.Group();
  private jaw = new THREE.Group();
  private spine: THREE.Vector3[] = [];
  private body: THREE.BufferGeometry;
  private side = new THREE.Vector3();
  private along = new THREE.Vector3();
  private point = new THREE.Vector3();
  private eye: THREE.MeshStandardMaterial;
  /** Its lights run brighter as it hunts and flare as it coils. */
  private skin: THREE.MeshStandardMaterial;

  constructor(kit: Kit, scene: THREE.Scene) {
    const hide = eelTextures(kit);
    hide.map.repeat.set(2, 1);
    hide.bump.repeat.set(2, 1);
    const spots = spotTexture(kit);
    spots.repeat.set(1, 4);
    const skin = new THREE.MeshStandardMaterial({ map: hide.map, bumpMap: hide.bump, bumpScale: 1.6, roughness: 0.36, envMapIntensity: 1.6, side: THREE.DoubleSide, emissive: 0xff5f78, emissiveMap: spots, emissiveIntensity: 1 });
    this.skin = skin;
    const gum = new THREE.MeshStandardMaterial({ color: 0xa03a4a, map: hide.bump, roughness: 0.4 });
    const bone = new THREE.MeshStandardMaterial({ color: 0xf4efda, map: hide.bump, roughness: 0.35, emissive: 0x605a48 });
    this.eye = new THREE.MeshStandardMaterial({ color: 0x101800, map: hide.bump, emissive: 0xd6ff3a, emissiveIntensity: 3 });

    // The body is one skin over the spine, laid again every frame.
    const verts = (LINKS + 1) * (SIDES + 1);
    this.body = new THREE.BufferGeometry();
    this.body.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts * 3), 3).setUsage(THREE.DynamicDrawUsage));
    const uv = new Float32Array(verts * 2);
    const index: number[] = [];
    for (let i = 0; i <= LINKS; i += 1) {
      for (let s = 0; s <= SIDES; s += 1) {
        const o = i * (SIDES + 1) + s;
        uv[o * 2] = s / SIDES;
        uv[o * 2 + 1] = (i / LINKS) * 5;
        if (i < LINKS && s < SIDES) index.push(o, o + 1, o + SIDES + 1, o + 1, o + SIDES + 2, o + SIDES + 1);
      }
      this.spine.push(new THREE.Vector3());
    }
    this.body.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.body.setIndex(index);
    const trunk = new THREE.Mesh(this.body, skin);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    trunk.frustumCulled = false;
    this.group.add(trunk);

    const part = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      to.add(mesh);
      return mesh;
    };
    part(taperTube([[0, 0.02, -0.35], [0, 0.14, 0.05], [0, 0.12, 0.5], [0, 0.05, 1.02]], [0.4, 0.46, 0.33, 0.13], 14, 12, 0.6), skin, this.head).scale.y = 0.85;
    this.head.add(this.jaw);
    this.jaw.position.set(0, -0.1, 0.05);
    part(taperTube([[0, -0.06, -0.1], [0, -0.1, 0.4], [0, -0.04, 0.92]], [0.33, 0.24, 0.1], 12, 10, 0.5), skin, this.jaw).scale.y = 0.6;
    part(new THREE.SphereGeometry(0.2, 10, 8), gum, this.head, 0, -0.03, 0.42).scale.set(1, 0.5, 2);
    for (let i = 0; i < 6; i += 1) {
      const z = 0.42 + i * 0.1;
      for (const side of [-1, 1]) {
        part(new THREE.ConeGeometry(0.028, 0.16, 5).rotateX(Math.PI), bone, this.head, side * (0.25 - i * 0.03), -0.06, z);
        part(new THREE.ConeGeometry(0.026, 0.14, 5), bone, this.jaw, side * (0.22 - i * 0.028), 0.06, z - 0.05);
      }
    }
    for (const side of [-1, 1]) part(new THREE.SphereGeometry(0.075, 12, 10), this.eye, this.head, side * 0.25, 0.32, 0.42).castShadow = false;
    this.head.scale.setScalar(1.15);
    this.group.add(this.head);
    scene.add(this.group);
    this.reset();
  }

  reset(): void {
    this.held = null;
    this.prey = null;
    this.hide(14);
    this.grudge = 0;
    this.heardFor = 0;
    this.warning = 0;
    this.net = -1;
    this.lastNet = -1;
  }

  get hunting(): boolean { return this.mood !== 'den' && this.mood !== 'slip'; }
  /** The pen it is after, or -1. */
  get pen(): number { return this.hunting ? this.net : -1; }
  /** Dangerous right now to anything small. */
  get threatening(): boolean { return this.mood === 'coil' || this.mood === 'strike'; }

  /** The chime carries, and it is not only the seahorses that hear it. */
  hear(x: number, z: number): void {
    this.heardFor = 9;
    this.heardX = x;
    this.heardZ = z;
    if (this.mood === 'den') this.wait = Math.min(this.wait, 2.5);
  }

  /** The flare. Returns true if the moray was close enough to be driven off. */
  dazzle(x: number, z: number, reach: number, events: EelEvents): boolean {
    if (!this.hunting || this.mood === 'flee' || Math.hypot(this.x - x, this.z - z) > reach) return false;
    this.letGo(events);
    this.mood = 'flee';
    this.warning = 0;
    if (this.net >= 0) { this.lastNet = this.net; this.net = -1; }
    return true;
  }

  private letGo(events: EelEvents): void {
    const h = this.held;
    this.held = null;
    this.prey = null;
    if (!h) return;
    h.state = 'free';
    h.panic = 1.2;
    h.stirred = 9;
    events.drops(h);
  }

  private hide(seconds: number): void {
    this.mood = 'den';
    this.wait = seconds;
    this.x = DEN.x + Math.sin(denYaw) * 5;
    this.z = DEN.z + Math.cos(denYaw) * 5;
    this.heading = denYaw + Math.PI;
    this.speed = 0;
    this.y = seabed(DEN.x, DEN.z) + 1.1;
    this.spine.forEach((p, i) => p.set(this.x + Math.sin(denYaw) * i * LINK, this.y, this.z + Math.cos(denYaw) * i * LINK));
  }

  private pick(c: EelContext): void {
    let best = -Infinity;
    const before = this.prey;
    this.prey = null;
    for (const h of c.flock.horses) {
      if (h.state !== 'free') continue;
      let alone = 12;
      for (const o of c.flock.horses) if (o !== h && o.state === 'free') alone = Math.min(alone, Math.hypot(o.x - h.x, o.z - h.z));
      const guard = Math.min(16, Math.hypot(h.x - c.diverX, h.z - c.diverZ));
      let score = alone * 0.8 + guard * 0.7 - Math.hypot(h.x - this.x, h.z - this.z) * 0.4;
      if (c.flock.hidden(h)) score -= 9;
      if (this.heardFor > 0 && Math.hypot(h.x - this.heardX, h.z - this.heardZ) < 14) score += 14;
      if (h === before) score += 2;
      if (h.numb > 0) score += 10;
      if (score > best) { best = score; this.prey = h; }
    }
  }

  private swim(dt: number, x: number, z: number, speed: number, turn: number): number {
    this.heading = turnTo(this.heading, Math.atan2(x - this.x, z - this.z), turn * dt);
    this.speed += (speed - this.speed) * Math.min(1, dt * 4);
    this.x += Math.sin(this.heading) * this.speed * dt;
    this.z += Math.cos(this.heading) * this.speed * dt;
    return Math.hypot(x - this.x, z - this.z);
  }

  update(dt: number, c: EelContext, events: EelEvents): void {
    this.heardFor = Math.max(0, this.heardFor - dt);
    this.rest = Math.max(0, this.rest - dt);
    const toDiver = Math.hypot(c.diverX - this.x, c.diverZ - this.z);

    if (this.mood === 'den') {
      if (c.awake) this.wait -= dt;
      if (c.ramming) this.wait = Math.min(this.wait, 4);
      if (this.wait <= 0 && (c.flock.count('free') > 0 || c.ramming)) {
        this.mood = 'prowl';
        this.rest = 1.5;
        this.rethink = 0;
        events.leaves();
      }
    } else if (this.mood === 'prowl') {
      this.rethink -= dt;
      if (c.ramming && c.pens.every((p) => p.closed)) { this.stalkNet(dt, c, events); this.clear(c); this.follow(dt); return; }
      this.net = -1;
      if (this.rethink <= 0 || !this.prey || this.prey.state !== 'free') { this.pick(c); this.rethink = 1.6; }
      this.grudge = toDiver < 6.5 ? this.grudge + dt : Math.max(0, this.grudge - dt * 0.5);
      if (!this.prey) { this.mood = 'flee'; return; }
      const gap = this.swim(dt, this.prey.x, this.prey.z, 5.2 * c.pace, 2.6);
      if (this.rest <= 0 && this.grudge > 1.6 && toDiver < 7.5) { this.atDiver = true; this.coil(c, events); }
      else if (this.rest <= 0 && gap < 6.2) { this.atDiver = false; this.coil(c, events); }
    } else if (this.mood === 'coil') {
      this.wait -= dt;
      this.warning = 1;
      if (c.diverKicking && toDiver < 3) { this.warning = 0; this.settle(5); events.parried(); this.clear(c); this.follow(dt); return; }
      const aim = this.net >= 0 ? c.pens[this.net] : this.prey;
      const tx = this.atDiver || !aim ? c.diverX : aim.x;
      const tz = this.atDiver || !aim ? c.diverZ : aim.z;
      this.speed += (0.7 - this.speed) * Math.min(1, dt * 6);
      if (this.wait > 0.2) this.heading = turnTo(this.heading, Math.atan2(tx - this.x, tz - this.z), 5 * dt);
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      if (this.wait <= 0) { this.mood = 'strike'; this.wait = 0.6; this.speed = 15.5; events.strikes(); }
    } else if (this.mood === 'strike') {
      this.wait -= dt;
      this.warning = Math.max(0, this.warning - dt * 3);
      this.x += Math.sin(this.heading) * this.speed * dt;
      this.z += Math.cos(this.heading) * this.speed * dt;
      const mouthX = this.x + Math.sin(this.heading) * 0.9;
      const mouthZ = this.z + Math.cos(this.heading) * 0.9;
      if (c.jellies.touching(mouthX, mouthZ, 0.5)) {
        this.stun(events);
      } else if (this.net >= 0 && Math.hypot(this.x - c.pens[this.net].x, this.z - c.pens[this.net].z) < PEN_RADIUS + 1.7) {
        const pen = c.pens[this.net];
        this.settle(2.8);
        events.rams(pen);
        if (!pen.closed) { this.lastNet = this.net; this.net = -1; }
      } else if (Math.hypot(c.diverX - mouthX, c.diverZ - mouthZ) < 1.6 && !c.diverKicking && events.bites(this.x, this.z)) {
        this.settle(6);
      } else {
        for (const h of c.flock.horses) {
          if (h.state !== 'free' || Math.hypot(h.x - mouthX, h.z - mouthZ) > 1.45) continue;
          h.state = 'held';
          h.called = 0;
          this.held = h;
          this.mood = 'carry';
          events.catches(h);
          break;
        }
      }
      if (this.mood === 'strike' && this.wait <= 0) this.settle(2.6);
    } else if (this.mood === 'recoil') {
      this.wait -= dt;
      this.swim(dt, this.x + Math.sin(this.heading + 1.2) * 5, this.z + Math.cos(this.heading + 1.2) * 5, 3, 1.6);
      if (this.wait <= 0) { this.mood = 'prowl'; this.rethink = 0; }
    } else if (this.mood === 'carry') {
      if (c.diverKicking && toDiver < 2.6) { this.letGo(events); this.mood = 'flee'; return; }
      if (this.swim(dt, DEN.x, DEN.z, RULES.morayCarry * Math.sqrt(c.pace), 2.6) < 1.8) {
        const h = this.held;
        this.held = null;
        if (h) { h.state = 'gone'; events.eats(h); }
        this.mood = 'slip';
        this.wait = 1.8;
      }
    } else if (this.mood === 'stun') {
      this.wait -= dt;
      this.speed *= Math.max(0, 1 - dt * 5);
      this.heading += Math.sin(this.wait * 9) * dt * 1.4;
      if (this.wait <= 0) this.mood = 'flee';
    } else if (this.mood === 'flee') {
      if (this.swim(dt, DEN.x, DEN.z, 9.5, 4) < 1.8) { this.mood = 'slip'; this.wait = 1.6; }
    } else {
      this.slip(dt, c.pace);
    }
    // A jellyfish lit by a flare reaches it wherever it is.
    if ((this.mood === 'prowl' || this.mood === 'coil' || this.mood === 'carry') && c.jellies.touching(this.x, this.z, 0.3)?.lit) this.stun(events);
    this.clear(c);
    this.follow(dt);
    this.carry(dt);
  }

  private stun(events: EelEvents): void {
    this.letGo(events);
    this.mood = 'stun';
    this.wait = 5;
    this.warning = 0;
    this.net = -1;
    events.stung();
  }

  /** Round to the front of a full pen, then coil and strike at the net. */
  private stalkNet(dt: number, c: EelContext, events: EelEvents): void {
    if (this.net < 0) {
      let best = Infinity;
      c.pens.forEach((p, i) => {
        const d = Math.hypot(p.x - this.x, p.z - this.z) + (i === this.lastNet ? 60 : 0) + Math.random() * 40;
        if (d < best) { best = d; this.net = i; }
      });
      this.lastNet = this.net;
    }
    const pen = c.pens[this.net];
    const gap = this.swim(dt, pen.x, pen.z, 5.6 * c.pace, 2.8);
    if (this.rest <= 0 && gap < PEN_RADIUS + 5.4) { this.atDiver = false; this.coil(c, events); }
  }

  /** The menus are up: it goes home and stays there. */
  idle(dt: number, pens: Pen[]): void {
    this.warning = 0;
    if (this.mood === 'slip') this.slip(dt, 1);
    else if (this.mood !== 'den') { if (this.swim(dt, DEN.x, DEN.z, 4, 2.4) < 1.8) { this.mood = 'slip'; this.wait = 1.8; } }
    else this.wait = 11;
    this.around(pens);
    this.follow(dt);
    this.carry(dt);
  }

  private coil(c: EelContext, events: EelEvents): void {
    this.mood = 'coil';
    this.wait = (this.net >= 0 ? 1.5 : 0.95) / Math.sqrt(c.pace);
    events.coils(this.atDiver, this.net >= 0);
  }

  private settle(seconds: number): void {
    this.mood = 'recoil';
    this.wait = 1.3;
    this.rest = seconds;
    this.grudge = 0;
  }

  private slip(dt: number, pace: number): void {
    this.wait -= dt;
    this.heading = turnTo(this.heading, denYaw, 6 * dt);
    this.x += Math.sin(denYaw) * 6 * dt;
    this.z += Math.cos(denYaw) * 6 * dt;
    if (this.wait <= 0) this.hide(RULES.morayRest / pace);
  }

  /** It cannot pass through a pen or a boulder, and it swims round a jellyfish unless it is striking. */
  private clear(c: EelContext): void {
    this.around(c.pens);
    if (this.mood !== 'prowl' && this.mood !== 'carry') return;
    for (const j of c.jellies.list) {
      if (!j.live) continue;
      const dx = this.x - j.x;
      const dz = this.z - j.z;
      const d = Math.hypot(dx, dz) || 0.01;
      const r = RULES.jellyReach + 1.2;
      if (d < r) { this.x = j.x + (dx / d) * r; this.z = j.z + (dz / d) * r; }
    }
  }

  private around(pens: Pen[]): void {
    const push = (x: number, z: number, r: number): void => {
      const dx = this.x - x;
      const dz = this.z - z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d < r) { this.x = x + (dx / d) * r; this.z = z + (dz / d) * r; }
    };
    for (const p of pens) push(p.x, p.z, PEN_RADIUS + 1);
    for (const b of BOULDERS) push(b.x, b.z, b.r + 0.6);
  }

  private carry(dt: number): void {
    if (!this.held) return;
    const h = this.held;
    const k = Math.min(1, dt * 18);
    h.x += (this.x + Math.sin(this.heading) * 1.15 - h.x) * k;
    h.z += (this.z + Math.cos(this.heading) * 1.15 - h.z) * k;
    h.y += (this.y + 0.1 - h.y) * k;
    h.vx = 0;
    h.vz = 0;
    h.heading = this.heading + Math.PI / 2 + Math.sin(this.wave * 3) * 0.4;
  }

  private follow(dt: number): void {
    this.group.visible = this.mood !== 'den';
    const inside = this.mood === 'slip' || this.mood === 'den';
    const floor = (inside ? seabed(DEN.x, DEN.z) : seabed(this.x, this.z)) + 1.15;
    this.y += (floor + (this.mood === 'coil' ? 0.5 : 0) - this.y) * Math.min(1, dt * 5);
    this.wave += dt * (1.6 + this.speed * 0.9);
    const first = this.spine[0];
    first.set(this.x, this.y, this.z);
    // Each link is drawn along by the one before it, and the whole length ripples.
    for (let i = 1; i <= LINKS; i += 1) {
      const p = this.spine[i];
      const q = this.spine[i - 1];
      this.along.subVectors(p, q);
      const d = this.along.length() || 1;
      p.copy(q).addScaledVector(this.along, LINK / d);
    }
    const position = this.body.attributes.position as THREE.BufferAttribute;
    const swing = this.mood === 'coil' ? 0.55 : 0.3;
    for (let i = 0; i <= LINKS; i += 1) {
      const t = i / LINKS;
      const a = this.spine[Math.max(0, i - 1)];
      const b = this.spine[Math.min(LINKS, i + 1)];
      this.along.subVectors(a, b).normalize();
      this.side.set(this.along.z, 0, -this.along.x).normalize();
      this.point.copy(this.spine[i]).addScaledVector(this.side, Math.sin(this.wave - i * 0.3) * swing * Math.min(1, t * 3));
      const r = 0.42 * Math.min(1, 0.85 + t * 2) * Math.pow(1 - t * 0.98, 0.55);
      for (let s = 0; s <= SIDES; s += 1) {
        const turn = (s / SIDES) * Math.PI * 2;
        const up = Math.cos(turn);
        // The long fin along its back.
        const crest = s === 0 || s === SIDES ? 0.3 * Math.min(1, t * 6) * (1 - t * 0.7) : 0;
        const across = Math.sin(turn) * r * 0.82;
        position.setXYZ(i * (SIDES + 1) + s, this.point.x + this.side.x * across, this.point.y + up * r + crest, this.point.z + this.side.z * across);
      }
    }
    position.needsUpdate = true;
    this.body.computeVertexNormals();
    this.head.position.copy(first);
    this.head.rotation.set(this.mood === 'coil' ? -0.12 : 0, this.heading, Math.sin(this.wave) * 0.05);
    const gape = this.mood === 'stun' ? 0.7 : this.mood === 'coil' ? 0.5 : this.mood === 'strike' ? 0.8 : this.mood === 'carry' ? 0.42 : 0.12 + Math.sin(this.wave * 0.7) * 0.06;
    this.jaw.rotation.x += (gape - this.jaw.rotation.x) * Math.min(1, dt * 12);
    this.skin.emissiveIntensity = this.mood === 'stun' ? 0.25 + Math.random() * 0.8 : 2.1 + Math.sin(this.wave * 0.8) * 0.5 + this.warning * 3;
    this.eye.emissiveIntensity = this.mood === 'stun' ? 0.3 : 2.4 + this.warning * 5;
  }

  /** A point along its length, 0 at the head and 1 at the tail. */
  along01(t: number): THREE.Vector3 { return this.spine[Math.round(t * LINKS)]; }

  /** How near it is to its den, for the marker: metres left to carry. */
  get homeward(): number { return Math.hypot(this.x - DEN.x, this.z - DEN.z); }
}
