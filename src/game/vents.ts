// The vents: cracks in the seabed that breathe out air. The diver fills the
// tank in the bubbles. A vent runs dry as it is used and takes a while to fill,
// and while it blows, whatever is in its bubbles is hidden from the moray.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { RULES, seabed, VENT_SPOTS } from './layout';
import type { Particles } from './particles';
import { sea, type SeaUniforms } from './shading';
import { rockGeometry } from './shapes';
import { glowTexture, makeRng, rockTextures } from './textures';

const STONES = 9;

export interface Vent {
  x: number;
  z: number;
  /** How much air is left, 0 to 1. */
  left: number;
  /** Seconds until a dry vent blows again. */
  rest: number;
}

export class Vents {
  readonly list: Vent[] = VENT_SPOTS.map((s) => ({ x: s.x, z: s.z, left: 1, rest: 0 }));
  private halos: THREE.MeshBasicMaterial[] = [];
  private edges: THREE.MeshBasicMaterial[] = [];
  /** One lamp, at whichever vent the diver is nearest. */
  private light = new THREE.PointLight(0x62dcff, 0, 13, 1.7);

  constructor(kit: Kit, scene: THREE.Scene, uniforms: SeaUniforms) {
    const rand = makeRng(303);
    const stone = rockTextures(kit);
    const rock = sea(new THREE.MeshStandardMaterial({ map: stone.map, bumpMap: stone.bump, bumpScale: 3, roughness: 0.8, color: 0x9fb6bc }), uniforms, { caustics: true });
    const throat = new THREE.MeshStandardMaterial({ color: 0x0a2a30, map: stone.map, emissive: 0x4fd8ff, emissiveIntensity: 0.9, roughness: 0.6 });
    const lump = rockGeometry(41, 12, 8);
    const glow = glowTexture(kit);
    const lumps = new THREE.InstancedMesh(lump, rock, this.list.length * STONES);
    lumps.castShadow = true;
    lumps.receiveShadow = true;
    lumps.frustumCulled = false;
    scene.add(lumps, this.light);
    const matrix = new THREE.Matrix4();
    const spin = new THREE.Quaternion();
    let n = 0;
    for (const spot of this.list) {
      const base = seabed(spot.x, spot.z);
      const group = new THREE.Group();
      group.position.set(spot.x, base, spot.z);
      scene.add(group);
      for (let i = 0; i < STONES; i += 1) {
        const a = (i / STONES) * Math.PI * 2 + rand() * 0.4;
        const r = 0.36 + rand() * 0.34;
        const out = 0.95 + rand() * 0.25;
        spin.setFromEuler(new THREE.Euler(rand() * 3, rand() * 6, 0));
        lumps.setMatrixAt(n, matrix.compose(new THREE.Vector3(spot.x + Math.cos(a) * out, base + 0.05, spot.z + Math.sin(a) * out), spin, new THREE.Vector3(r, r * 0.9, r)));
        n += 1;
      }
      const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.8, 20).rotateX(-Math.PI / 2), throat);
      mouth.position.y = 0.16;
      group.add(mouth);
      const halo = new THREE.MeshBasicMaterial({ map: glow, color: 0x58d8ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
      const pool = new THREE.Mesh(new THREE.CircleGeometry(RULES.ventReach * 1.7, 32).rotateX(-Math.PI / 2), halo);
      pool.position.y = 0.25;
      group.add(pool);
      // The edge of the bubbles, so it is plain where to stop.
      const edge = new THREE.MeshBasicMaterial({ color: 0x7fe6ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
      const ring = new THREE.Mesh(new THREE.RingGeometry(RULES.ventReach - 0.09, RULES.ventReach, 56).rotateX(-Math.PI / 2), edge);
      ring.position.y = 0.4;
      group.add(ring);
      this.halos.push(halo);
      this.edges.push(edge);
    }
  }

  reset(): void {
    for (const v of this.list) { v.left = 1; v.rest = 0; }
  }

  /** True inside the bubbles of a vent that is blowing. */
  covers(x: number, z: number): boolean {
    return this.list.some((v) => v.rest <= 0 && Math.hypot(v.x - x, v.z - z) < RULES.ventReach);
  }

  /** Breathe at a point. Returns how much of a tank came in. want is how much room the tank has. */
  breathe(dt: number, x: number, z: number, want: number): number {
    for (const v of this.list) {
      if (v.rest > 0 || want <= 0 || Math.hypot(v.x - x, v.z - z) > RULES.ventReach) continue;
      const got = Math.min(want, RULES.ventFlow * dt, v.left * RULES.ventHolds);
      v.left -= got / RULES.ventHolds;
      if (v.left <= 0.02) { v.left = 0; v.rest = RULES.ventRest; }
      return got;
    }
    return 0;
  }

  update(dt: number, time: number, focus: THREE.Vector3, particles: Particles): void {
    let near = Infinity;
    this.list.forEach((v, i) => {
      if (v.rest > 0) { v.rest -= dt; if (v.rest <= 0) v.left = 1; } else v.left = Math.min(1, v.left + dt / 60);
      const strength = v.rest > 0 ? 0.06 : 0.45 + v.left * 0.55;
      const breath = strength * (1 + Math.sin(time * 2.1 + i * 2) * 0.14);
      this.halos[i].opacity = breath * 0.5;
      this.edges[i].opacity = breath * 0.42;
      const away = Math.hypot(v.x - focus.x, v.z - focus.z);
      if (away < near) { near = away; this.light.position.set(v.x, seabed(v.x, v.z) + 2.2, v.z); this.light.intensity = breath * 46; }
      if (away > 30 || Math.random() > dt * 34 * strength) return;
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.8;
      particles.emit({ x: v.x + Math.cos(a) * r, y: seabed(v.x, v.z) + 0.3, z: v.z + Math.sin(a) * r, vx: Math.cos(a) * 0.7, vy: 2.2, vz: Math.sin(a) * 0.7, life: 2.6, size: 0.2 + Math.random() * 0.3, r: 0.4, g: 0.95, b: 1.15, lift: 1.5, drag: 0.35 });
    });
  }
}
