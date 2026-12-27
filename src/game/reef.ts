// The small things that live on the seabed: anemones that wave, urchins,
// starfish and shells. Each is one geometry, set out many times by world.ts.
import * as THREE from 'three';
import { merged, painted, taperTube } from './shapes';
import { makeRng } from './textures';

/** One unit tall, so the sea's sway bends the tips and not the foot. */
export function anemoneGeometry(): THREE.BufferGeometry {
  const rand = makeRng(611);
  const parts: THREE.BufferGeometry[] = [];
  const foot = new THREE.CylinderGeometry(0.34, 0.46, 0.4, 12, 1);
  foot.translate(0, 0.18, 0);
  parts.push(painted(foot, 0x6a4a5a, 0xc090a8));
  for (let i = 0; i < 26; i += 1) {
    const a = i * 2.4;
    const r = 0.1 + Math.sqrt(i / 26) * 0.3;
    const out = r + 0.2 + rand() * 0.35;
    const high = 0.75 + rand() * 0.25;
    parts.push(painted(taperTube([[Math.cos(a) * r, 0.32, Math.sin(a) * r], [Math.cos(a) * out * 0.9, high * 0.72, Math.sin(a) * out * 0.9], [Math.cos(a) * out * 1.25, high, Math.sin(a) * out * 1.25]], [0.062, 0.052, 0.036], 4, 4), 0xa8788c, 0xffffff));
  }
  return merged(parts);
}

export function urchinGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [painted(new THREE.SphereGeometry(0.3, 12, 8), 0x8a8a8a)];
  const up = new THREE.Vector3(0, 1, 0);
  const way = new THREE.Vector3();
  const spin = new THREE.Quaternion();
  for (let i = 0; i < 46; i += 1) {
    const y = 1 - (i / 46) * 1.35;
    const flat = Math.sqrt(Math.max(0, 1 - y * y));
    way.set(Math.cos(i * 2.4) * flat, y, Math.sin(i * 2.4) * flat);
    const spine = new THREE.ConeGeometry(0.024, 0.42, 3, 1, true);
    spine.translate(0, 0.46, 0);
    spine.applyQuaternion(spin.setFromUnitVectors(up, way));
    parts.push(painted(spine, 0xffffff));
  }
  const g = merged(parts);
  g.translate(0, 0.2, 0);
  return g;
}

export function starfishGeometry(): THREE.BufferGeometry {
  const arms: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    const at = (r: number, bend: number): [number, number, number] => [Math.cos(a + bend) * r, 0.05, Math.sin(a + bend) * r];
    arms.push(painted(taperTube([at(0, 0), at(0.3, 0.05), at(0.62, 0.16)], [0.17, 0.13, 0.04], 8, 7, 2), 0xb0b0b0, 0xffffff));
  }
  const g = merged(arms);
  g.scale(1, 0.62, 1);
  g.computeVertexNormals();
  return g;
}

/** Half a scallop, ribbed, lying on the sand. */
export function shellGeometry(): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(0.32, 22, 4, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const rib = 1 + Math.cos(a * 11) * 0.07;
    const hinge = 1 - Math.max(0, -Math.sin(a)) * 0.32;
    p.setXYZ(i, p.getX(i) * rib * hinge, p.getY(i) * 0.42 * rib, p.getZ(i) * rib * hinge);
  }
  g.computeVertexNormals();
  return painted(g, 0xd8c0b0, 0xffffff);
}
