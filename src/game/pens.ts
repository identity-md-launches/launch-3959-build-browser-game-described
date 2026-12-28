// The three pens: a ring of driftwood posts hung with net, a mouth that faces
// the middle of the cove, and a lantern on each side of it. A full pen draws
// its net across the mouth and its lanterns turn from amber to sea green. A pen
// whose turn has not come is shut and dark. A net can be cut or rammed open.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { FIRST_PEN, PEN_MOUTH, PEN_RADIUS, PEN_SPOTS, PEN_TAKES, RULES, seabed } from './layout';
import { sea, type SeaUniforms } from './shading';
import { glowTexture, makeRng, netTexture, woodTextures } from './textures';

export interface Pen {
  x: number;
  z: number;
  /** Heading of the mouth: atan2(x, z) of the way out. */
  mouth: number;
  count: number;
  closed: boolean;
  /** False until its turn: dark, shut, and it takes nothing in. */
  lit: boolean;
  /** Rams the net has taken since it was last drawn. */
  wear: number;
  /** 1 as something strikes or cuts the net, dying away. */
  jolt: number;
  /** True once closing it has been paid for. */
  paid: boolean;
}

export interface Pens {
  list: Pen[];
  reset(): void;
  /** focus is where the diver is. */
  update(dt: number, time: number, focus: { x: number; z: number }): void;
}

const POSTS = 15;
const OPEN = new THREE.Color(0xffb14a);
const SHUT = new THREE.Color(0x4ff0c0);
const DARK = new THREE.Color(0x2a6a7a);
const TORN = new THREE.Color(0xff5468);

export function buildPens(kit: Kit, scene: THREE.Scene, uniforms: SeaUniforms): Pens {
  const rand = makeRng(77);
  const wood = woodTextures(kit);
  const woodMaterial = sea(new THREE.MeshStandardMaterial({ map: wood.map, bumpMap: wood.bump, bumpScale: 2, roughness: 0.85 }), uniforms, { caustics: true });
  const ropeMaterial = new THREE.MeshStandardMaterial({ map: wood.map, bumpMap: wood.bump, bumpScale: 1, color: 0xe8d8a8, roughness: 0.95 });
  const net = netTexture(kit);
  const netMaterial = new THREE.MeshStandardMaterial({ map: net, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.9 });
  const glow = glowTexture(kit);
  const list: Pen[] = [];
  const parts: Array<{ lamp: THREE.MeshStandardMaterial; halo: THREE.MeshBasicMaterial; gate: THREE.Mesh; group: THREE.Group; glow: number; lit: number; flash: number }> = [];
  // One lamp for all three, at whichever pen the diver is nearest: they are too far apart to be seen together.
  const light = new THREE.PointLight(OPEN, 40, 20, 1.5);
  scene.add(light);
  const post = new THREE.CylinderGeometry(0.13, 0.19, 2.6, 8);
  const stout = new THREE.CylinderGeometry(0.18, 0.26, 3.9, 10);
  const bulb = new THREE.SphereGeometry(0.36, 16, 12);
  const up = new THREE.Vector3(0, 1, 0);

  const arc = (from: number, to: number, r: number, low: number, high: number, sag: number, steps: number): THREE.BufferGeometry => {
    const positions: number[] = [];
    const uvs: number[] = [];
    const index: number[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const a = from + (to - from) * t;
      const dip = sag * Math.abs(Math.sin(t * Math.PI * (steps / 3)));
      positions.push(Math.sin(a) * r, low, Math.cos(a) * r, Math.sin(a) * r, high - dip, Math.cos(a) * r);
      uvs.push(((to - from) * r * t) / 1.5, 0, ((to - from) * r * t) / 1.5, (high - low) / 1.5);
      if (i < steps) { const o = i * 2; index.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  };

  for (const spot of PEN_SPOTS) {
    const mouth = Math.atan2(-spot.x, -spot.z);
    const group = new THREE.Group();
    group.position.set(spot.x, seabed(spot.x, spot.z), spot.z);
    scene.add(group);
    const solid = (g: THREE.BufferGeometry, m: THREE.Material): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    };
    const from = mouth + PEN_MOUTH;
    const to = mouth + Math.PI * 2 - PEN_MOUTH;
    const corners: THREE.Vector3[] = [];
    for (let i = 0; i < POSTS; i += 1) {
      const a = from + ((to - from) * i) / (POSTS - 1);
      const gatePost = i === 0 || i === POSTS - 1;
      const mesh = solid(gatePost ? stout : post, woodMaterial);
      mesh.position.set(Math.sin(a) * PEN_RADIUS, gatePost ? 1.7 : 1.1, Math.cos(a) * PEN_RADIUS);
      mesh.rotation.set((rand() - 0.5) * 0.14, rand() * 6, (rand() - 0.5) * 0.14);
      corners.push(new THREE.Vector3(Math.sin(a) * PEN_RADIUS, 2.05, Math.cos(a) * PEN_RADIUS));
    }
    solid(arc(from, to, PEN_RADIUS, 0, 2.05, 0.25, (POSTS - 1) * 3), netMaterial);
    for (const height of [0.15, -0.95]) {
      const line = corners.flatMap((c, i) => {
        const here = new THREE.Vector3(c.x, c.y + height, c.z);
        if (i === corners.length - 1) return [here];
        return [here, here.clone().lerp(corners[i + 1], 0.5).setY(c.y + height - 0.22)];
      });
      solid(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), POSTS * 6, 0.055, 5, false), ropeMaterial);
    }
    // Two short fences that lead a herd to the mouth.
    for (const side of [-1, 1]) {
      const base = mouth + side * PEN_MOUTH;
      const previous = new THREE.Vector3(Math.sin(base) * PEN_RADIUS, 0.95, Math.cos(base) * PEN_RADIUS);
      for (let i = 1; i <= 2; i += 1) {
        const out = i * 1.7;
        const lean = mouth + side * 0.75;
        const mesh = solid(post, woodMaterial);
        mesh.position.set(Math.sin(base) * PEN_RADIUS + Math.sin(lean) * out, 0.4, Math.cos(base) * PEN_RADIUS + Math.cos(lean) * out);
        const end = mesh.position.clone().setY(0.95);
        const rail = solid(new THREE.CylinderGeometry(0.055, 0.055, previous.distanceTo(end), 5), ropeMaterial);
        rail.position.copy(previous).add(end).multiplyScalar(0.5);
        rail.quaternion.setFromUnitVectors(up, end.clone().sub(previous).normalize());
        previous.copy(end);
      }
    }
    const lamp = new THREE.MeshStandardMaterial({ color: 0x332211, emissive: OPEN.clone(), emissiveIntensity: 2.4, roughness: 0.25, map: wood.map });
    const halo = new THREE.MeshBasicMaterial({ map: glow, color: OPEN.clone(), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const side of [-1, 1]) {
      const a = mouth + side * PEN_MOUTH;
      const ball = solid(bulb, lamp);
      ball.castShadow = false;
      ball.position.set(Math.sin(a) * PEN_RADIUS, 3.85, Math.cos(a) * PEN_RADIUS);
    }
    const pool = new THREE.Mesh(new THREE.CircleGeometry(PEN_RADIUS * 1.5, 40).rotateX(-Math.PI / 2), halo);
    pool.position.y = 0.12;
    group.add(pool);
    const gate = solid(arc(mouth - PEN_MOUTH, mouth + PEN_MOUTH, PEN_RADIUS, 0, 2.4, 0.15, 9), netMaterial);
    gate.scale.y = 0.02;
    list.push({ x: spot.x, z: spot.z, mouth, count: 0, closed: false, lit: false, wear: 0, jolt: 0, paid: false });
    parts.push({ lamp, halo, gate, group, glow: 0, lit: 0, flash: 0 });
  }

  const color = new THREE.Color();
  return {
    list,
    reset() { list.forEach((p, i) => { p.count = 0; p.closed = false; p.wear = 0; p.jolt = 0; p.paid = false; p.lit = i === FIRST_PEN; }); },
    update(dt, time, focus) {
      let near = Infinity;
      list.forEach((pen, i) => {
        const p = parts[i];
        const want = pen.closed ? 1 : 0;
        if (want === 1 && p.glow < 0.01) p.flash = 1;
        p.glow += (want - p.glow) * Math.min(1, dt * 3.5);
        if (pen.lit && p.lit < 0.01) p.flash = 1;
        p.lit += ((pen.lit ? 1 : 0) - p.lit) * Math.min(1, dt * 3);
        p.flash = Math.max(0, p.flash - dt * 0.8);
        pen.jolt = Math.max(0, pen.jolt - dt * 1.6);
        color.copy(DARK).lerp(OPEN, p.lit).lerp(SHUT, p.glow).lerp(TORN, Math.min(0.85, pen.jolt + (pen.closed ? pen.wear * 0.3 : 0)));
        const sway = kit.reducedMotion ? 0 : pen.jolt * 0.07;
        p.group.rotation.set(Math.sin(time * 31) * sway, 0, Math.cos(time * 27) * sway);
        const breath = 1 + Math.sin(time * 1.7 + i * 2) * 0.12;
        const fill = (0.6 + (pen.count / RULES.penHolds) * 0.7) * (0.22 + p.lit * 0.78);
        p.lamp.emissive.copy(color);
        p.lamp.emissiveIntensity = 1.7 * breath + p.flash * 2;
        p.halo.color.copy(color);
        p.halo.opacity = (0.22 + p.flash * 0.3) * fill * breath;
        const away = Math.hypot(pen.x - focus.x, pen.z - focus.z);
        if (away < near) {
          near = away;
          light.position.set(pen.x + Math.sin(pen.mouth) * 3, seabed(pen.x, pen.z) + 5.4, pen.z + Math.cos(pen.mouth) * 3);
          light.color.copy(color);
          light.intensity = 34 * fill * breath + (kit.reducedMotion ? 0 : p.flash * 90);
        }
        p.gate.scale.y = 0.02 + Math.max(p.glow, 1 - p.lit) * 0.98;
      });
    },
  };
}

/** Keeps a swimmer from passing through a pen's net. Returns the way out of it, or null when it is not touching. */
export function netPush(pen: Pen, x: number, z: number, mayEnter: boolean): { x: number; z: number } | null {
  const dx = x - pen.x;
  const dz = z - pen.z;
  const d = Math.hypot(dx, dz);
  const wall = PEN_RADIUS + 0.7;
  if (d > wall || d < 0.001) return null;
  // The mouth is open a step further in than where a pen takes a seahorse, so one that crosses in a single long step is taken and not thrown back.
  if (mayEnter && pen.lit && !pen.closed && d > PEN_TAKES - 0.6) {
    let off = (Math.atan2(dx, dz) - pen.mouth) % (Math.PI * 2);
    if (off > Math.PI) off -= Math.PI * 2;
    if (off < -Math.PI) off += Math.PI * 2;
    if (Math.abs(off) < PEN_MOUTH - 0.08) return null;
  }
  return { x: pen.x + (dx / d) * wall, z: pen.z + (dz / d) * wall };
}
