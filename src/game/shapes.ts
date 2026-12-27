// Geometry built by hand: tapering tubes, painted parts, weathered rock and kelp.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeRng } from './textures';

/** Gives a geometry one flat colour (or a fade from foot to head) and drops its index, so parts can be merged. */
export function painted(geometry: THREE.BufferGeometry, color: number, headColor?: number): THREE.BufferGeometry {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const a = new THREE.Color(color);
  const b = new THREE.Color(headColor ?? color);
  const c = new THREE.Color();
  g.computeBoundingBox();
  const low = g.boundingBox ? g.boundingBox.min.y : 0;
  const tall = g.boundingBox ? Math.max(0.0001, g.boundingBox.max.y - low) : 1;
  for (let i = 0; i < count; i += 1) {
    c.copy(a).lerp(b, (g.attributes.position.getY(i) - low) / tall);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

export function merged(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p))) as THREE.BufferGeometry;
}

/** A tube along points, with its own radius at each point. */
export function taperTube(points: Array<[number, number, number]>, radii: number[], sides: number, steps: number, uvLength = 1): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const frames = curve.computeFrenetFrames(steps, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  const at = new THREE.Vector3();
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    curve.getPoint(t, at);
    const f = t * (radii.length - 1);
    const k = Math.min(radii.length - 2, Math.floor(f));
    const r = radii[k] + (radii[k + 1] - radii[k]) * (f - k);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    for (let s = 0; s <= sides; s += 1) {
      const a = (s / sides) * Math.PI * 2;
      const c = Math.cos(a) * r;
      const d = Math.sin(a) * r;
      positions.push(at.x + n.x * c + b.x * d, at.y + n.y * c + b.y * d, at.z + n.z * c + b.z * d);
      uvs.push(s / sides, t * uvLength);
      if (i < steps && s < sides) {
        const o = i * (sides + 1) + s;
        index.push(o, o + sides + 1, o + 1, o + 1, o + sides + 1, o + sides + 2);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A weathered rock about one unit in radius. */
export function rockGeometry(seed: number, around = 18, down = 12): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const g = new THREE.SphereGeometry(1, around, down);
  // The poles go to the sides: these are mostly seen from above.
  g.rotateX(Math.PI / 2);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  const waves = Array.from({ length: 7 }, () => ({ x: (rand() - 0.5) * 5, y: (rand() - 0.5) * 5, z: (rand() - 0.5) * 5, o: rand() * 6.3, a: 0.05 + rand() * 0.09 }));
  for (let i = 0; i < p.count; i += 1) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    let k = 1;
    for (const w of waves) k += w.a * (1 - 2 * Math.abs(Math.sin(x * w.x + y * w.y + z * w.z + w.o)));
    p.setXYZ(i, x * k, y * k * 0.86, z * k);
    uv.setXY(i, x * 0.75 + y * 0.4, z * 0.75 + y * 0.4);
  }
  g.computeVertexNormals();
  return g;
}

/** One kelp plant, one unit tall: a stem and the blades along it. Instances stretch it to height. */
export function kelpGeometry(seed: number, blades: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const stem = taperTube([[0, 0, 0], [0.05, 0.3, 0.04], [-0.04, 0.65, 0], [0, 0.97, 0.03]], [0.09, 0.07, 0.05, 0.02], 5, 7, 6);
  const parts: THREE.BufferGeometry[] = [painted(stem, 0x4a4a1c, 0x9a9434)];
  for (let i = 0; i < blades; i += 1) {
    const up = 0.1 + (i / blades) * 0.86;
    const turn = i * 2.4 + rand() * 0.7;
    const reach = (2.1 - up * 0.9) * (0.8 + rand() * 0.4);
    const wide = 0.12 + rand() * 0.05;
    const positions: number[] = [];
    const uvs: number[] = [];
    const index: number[] = [];
    for (let s = 0; s <= 4; s += 1) {
      const t = s / 4;
      const out = reach * t;
      const rise = up + (0.13 * Math.sin(t * 2.6) - 0.07 * t * t);
      const half = wide * Math.sin(Math.PI * (0.1 + t * 0.88)) + 0.008;
      const twist = 0.5 * Math.sin(t * 3 + i);
      for (const side of [-1, 1]) {
        positions.push(Math.cos(turn) * out - Math.sin(turn) * half * side, rise + twist * half * side * 0.08, Math.sin(turn) * out + Math.cos(turn) * half * side);
        uvs.push(side < 0 ? 0 : 1, t * 1.6);
      }
      if (s < 4) { const o = s * 2; index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    const light = new THREE.Color(0x3f4a16).lerp(new THREE.Color(0xc09a34), Math.min(1, up * 0.85 + rand() * 0.25));
    parts.push(painted(g, light.getHex()));
  }
  return merged(parts);
}

/** A tuft of eelgrass, one unit tall. */
export function grassGeometry(seed: number, blades: number): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < blades; i += 1) {
    const a = rand() * Math.PI * 2;
    const x = Math.cos(a) * rand() * 0.5;
    const z = Math.sin(a) * rand() * 0.5;
    const h = 0.55 + rand() * 0.45;
    const lean = 0.25 + rand() * 0.45;
    const g = new THREE.PlaneGeometry(0.075, h, 1, 3);
    g.translate(0, h / 2, 0);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v += 1) { const t = p.getY(v) / h; p.setXYZ(v, p.getX(v) * (1 - t * 0.8), p.getY(v), t * t * lean); }
    g.rotateY(a);
    g.translate(x, 0, z);
    g.computeVertexNormals();
    parts.push(painted(g, 0x2c5030, 0x86a850));
  }
  return merged(parts);
}
