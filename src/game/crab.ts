// The net-cutter: a big reef crab that walks to a full pen and snips at its
// net. Light means nothing to it, so the flare does not help. A kick throws it
// on its back and sends it home. Left alone, it opens the pen.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BOULDERS, PEN_NAMES, PEN_RADIUS, seabed, turnTo } from './layout';
import type { Pen } from './pens';
import { rockGeometry, taperTube } from './shapes';
import { coralTextures, rockTextures } from './textures';

export type CrabMood = 'away' | 'walk' | 'snip' | 'tossed' | 'leave';

export interface CrabEvents {
  sets(pen: Pen, name: string): void;
  snips(): void;
  cuts(pen: Pen): void;
  tossed(): void;
}

export class Crab {
  mood: CrabMood = 'away';
  x = 0;
  z = 0;
  /** 0 to 1: how far through the net it is. */
  cut = 0;
  target = -1;
  private wait = 10;
  private heading = 0;
  private vx = 0;
  private vz = 0;
  private roll = 0;
  private step = 0;
  private tick = 0;
  private lost = 0;
  private group = new THREE.Group();
  private body = new THREE.Group();
  private legs: Array<{ hip: THREE.Group; side: number; phase: number }> = [];
  private claws: Array<{ arm: THREE.Group; finger: THREE.Group; side: number }> = [];

  constructor(kit: Kit, scene: THREE.Scene) {
    const rock = rockTextures(kit);
    const bumps = coralTextures(kit);
    const shell = new THREE.MeshStandardMaterial({ color: 0xff6a4a, map: rock.map, bumpMap: bumps.bump, bumpScale: 2.2, roughness: 0.45, envMapIntensity: 1.4, emissive: 0x6a1408, emissiveIntensity: 0.9 });
    const limb = new THREE.MeshStandardMaterial({ color: 0xe2583c, map: bumps.map, bumpMap: bumps.bump, bumpScale: 1, roughness: 0.55, emissive: 0x4a1006, emissiveIntensity: 0.7 });
    const tip = new THREE.MeshStandardMaterial({ color: 0xffe6c8, map: bumps.map, roughness: 0.35, emissive: 0x553322 });
    const eye = new THREE.MeshStandardMaterial({ color: 0x200404, map: bumps.map, emissive: 0xff5468, emissiveIntensity: 2.6 });
    const part = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      to.add(mesh);
      return mesh;
    };
    this.group.add(this.body);
    scene.add(this.group);
    part(rockGeometry(12, 20, 12), shell, this.body, 0, 0.62, 0).scale.set(1.05, 0.5, 0.78);
    for (let i = 0; i < 7; i += 1) part(new THREE.ConeGeometry(0.09, 0.26, 6), tip, this.body, (i - 3) * 0.27, 0.98 - Math.abs(i - 3) * 0.05, -0.12 + Math.abs(i - 3) * 0.05);
    for (const side of [-1, 1]) {
      part(new THREE.CylinderGeometry(0.045, 0.06, 0.34, 7), limb, this.body, side * 0.26, 1, 0.6);
      part(new THREE.SphereGeometry(0.11, 10, 8), eye, this.body, side * 0.26, 1.2, 0.62);
      for (let i = 0; i < 4; i += 1) {
        const hip = new THREE.Group();
        hip.position.set(side * 0.78, 0.55, 0.32 - i * 0.28);
        hip.rotation.y = side * (0.45 - i * 0.32);
        this.body.add(hip);
        part(taperTube([[0, 0, 0], [side * 0.6, 0.38, 0], [side * 1.0, 0.05, 0], [side * 1.32, -0.55, 0]], [0.13, 0.11, 0.08, 0.02], 7, 12), limb, hip);
        this.legs.push({ hip, side, phase: i * 1.6 + (side > 0 ? Math.PI : 0) });
      }
      const arm = new THREE.Group();
      arm.position.set(side * 0.7, 0.6, 0.5);
      this.body.add(arm);
      part(taperTube([[0, 0, 0], [side * 0.45, 0.1, 0.3], [side * 0.3, 0.1, 0.78]], [0.15, 0.17, 0.15], 9, 10), limb, arm);
      part(taperTube([[side * 0.3, 0.1, 0.72], [side * 0.46, 0.12, 1.1], [side * 0.24, 0.1, 1.62]], [0.2, 0.27, 0.04], 10, 10), shell, arm);
      const finger = new THREE.Group();
      finger.position.set(side * 0.26, 0.1, 0.92);
      arm.add(finger);
      part(taperTube([[0, 0, 0], [-side * 0.2, 0, 0.28], [-side * 0.06, 0, 0.7]], [0.12, 0.1, 0.03], 8, 8), tip, finger);
      this.claws.push({ arm, finger, side });
    }
    this.group.scale.setScalar(1.2);
    this.group.visible = false;
  }

  reset(): void {
    this.mood = 'away';
    this.wait = 6;
    this.target = -1;
    this.cut = 0;
    this.group.visible = false;
  }

  get active(): boolean { return this.mood === 'walk' || this.mood === 'snip'; }

  /** A kick close by. Returns true if it went flying. */
  toss(fromX: number, fromZ: number, events: CrabEvents): boolean {
    if (!this.active) return false;
    const d = Math.hypot(this.x - fromX, this.z - fromZ) || 0.01;
    if (d > 3.3) return false;
    this.vx = ((this.x - fromX) / d) * 11;
    this.vz = ((this.z - fromZ) / d) * 11;
    this.mood = 'tossed';
    this.wait = 2.4;
    this.cut = 0;
    events.tossed();
    return true;
  }

  private spotAt(pen: Pen): { x: number; z: number } {
    // It works at the side of the net it comes to first.
    const a = pen.mouth + Math.PI * 0.42;
    return { x: pen.x + Math.sin(a) * (PEN_RADIUS + 1.5), z: pen.z + Math.cos(a) * (PEN_RADIUS + 1.5) };
  }

  update(dt: number, pens: Pen[], allowed: boolean, snip: number, rest: number, events: CrabEvents): void {
    this.tick -= dt;
    if (this.mood === 'away') {
      if (!allowed) return;
      this.wait -= dt;
      if (this.wait > 0) return;
      const full = pens.map((p, i) => ({ p, i })).filter((e) => e.p.closed);
      if (full.length === 0) return;
      const pick = full[Math.floor(Math.random() * full.length)];
      this.target = pick.i;
      const spot = this.spotAt(pick.p);
      const out = Math.hypot(spot.x, spot.z) || 1;
      // Out of the reef wall behind the pen, a few metres round from it.
      const a = Math.atan2(spot.x, spot.z) + (pick.i === 0 ? -0.36 : 0.36);
      this.x = Math.sin(a) * Math.min(52, out + 14);
      this.z = Math.cos(a) * Math.min(52, out + 14);
      this.heading = a + Math.PI;
      this.mood = 'walk';
      this.lost = 0;
      this.cut = 0;
      events.sets(pick.p, PEN_NAMES[pick.i]);
    } else if (this.mood === 'walk') {
      const pen = pens[this.target];
      if (!pen.closed) { this.leave(); return; }
      const spot = this.spotAt(pen);
      this.go(dt, spot.x, spot.z, 2.7);
      this.lost += dt;
      if (Math.hypot(spot.x - this.x, spot.z - this.z) < 0.7 || (this.lost > 14 && Math.hypot(pen.x - this.x, pen.z - this.z) < PEN_RADIUS + 2.4)) this.mood = 'snip';
    } else if (this.mood === 'snip') {
      const pen = pens[this.target];
      if (!pen.closed) { this.leave(); return; }
      this.heading = turnTo(this.heading, Math.atan2(pen.x - this.x, pen.z - this.z), dt * 5);
      this.cut += dt / snip;
      if (this.tick <= 0) { this.tick = 0.85; events.snips(); }
      if (this.cut >= 1) { events.cuts(pen); this.leave(); }
    } else if (this.mood === 'tossed') {
      this.wait -= dt;
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      this.vx *= Math.max(0, 1 - dt * 2.4);
      this.vz *= Math.max(0, 1 - dt * 2.4);
      if (this.wait <= 0) this.leave();
    } else {
      const out = Math.hypot(this.x, this.z) || 1;
      this.go(dt, (this.x / out) * 60, (this.z / out) * 60, 5);
      if (out > 53) { this.mood = 'away'; this.wait = rest; }
    }
  }

  private leave(): void { this.mood = 'leave'; this.cut = 0; this.target = -1; }

  private go(dt: number, x: number, z: number, speed: number): void {
    const want = Math.atan2(x - this.x, z - this.z);
    this.heading = turnTo(this.heading, want, dt * 3);
    this.x += Math.sin(want) * speed * dt;
    this.z += Math.cos(want) * speed * dt;
    this.step += dt * speed * 3.4;
    for (const b of BOULDERS) {
      const dx = this.x - b.x;
      const dz = this.z - b.z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d < b.r + 1.2) { this.x = b.x + (dx / d) * (b.r + 1.2); this.z = b.z + (dz / d) * (b.r + 1.2); }
    }
  }

  /** On the menus it stays in the rocks. */
  hide(): void { this.mood = 'away'; this.group.visible = false; }

  draw(dt: number, time: number): void {
    this.group.visible = this.mood !== 'away';
    if (!this.group.visible) return;
    const flying = this.mood === 'tossed';
    this.roll += ((flying ? Math.min(1, (2.4 - this.wait) * 3) * Math.PI : 0) - this.roll) * Math.min(1, dt * 11);
    const hop = flying ? Math.max(0, Math.sin(Math.min(1, (2.4 - this.wait) * 1.6) * Math.PI)) * 2.4 + 0.9 : 0;
    this.group.position.set(this.x, seabed(this.x, this.z) + hop, this.z);
    this.group.rotation.y = this.heading;
    this.body.rotation.z = this.roll;
    this.body.position.y = this.mood === 'walk' ? Math.abs(Math.sin(this.step)) * 0.07 : 0;
    for (const leg of this.legs) {
      const s = flying ? Math.sin(time * 19 + leg.phase) * 0.5 : Math.sin(this.step + leg.phase) * 0.3;
      leg.hip.rotation.z = leg.side * Math.max(-0.1, s) * 0.7;
      leg.hip.rotation.x = s * 0.3;
    }
    const busy = this.mood === 'snip';
    for (const claw of this.claws) {
      const beat = busy ? Math.max(0, Math.sin(time * 7.4 + (claw.side > 0 ? Math.PI : 0))) : 0.25;
      claw.finger.rotation.y = claw.side * beat * 0.7;
      claw.arm.rotation.y = claw.side * (busy ? -0.12 : 0.2) + Math.sin(time * 2 + claw.side) * 0.08;
      claw.arm.rotation.x = busy ? -0.14 - beat * 0.16 : 0;
    }
  }
}
