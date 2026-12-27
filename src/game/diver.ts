// The shepherd: a diver swimming face down, twin tanks and long fins seen from
// above, carrying a crook with a lantern on it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { taperTube } from './shapes';
import { weaveTextures } from './textures';

export interface DiverPose { time: number; speed: number; kicking: boolean; ringing: number; turning: number }

export interface Diver {
  group: THREE.Group;
  lantern: THREE.PointLight;
  beam: THREE.SpotLight;
  /** Where the lantern is in the world. */
  lampAt: THREE.Vector3;
  update(dt: number, pose: DiverPose): void;
}

export function buildDiver(kit: Kit, scene: THREE.Scene): Diver {
  const weave = weaveTextures(kit);
  const cloth = (color: number, roughness: number, metalness = 0): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, map: weave.map, bumpMap: weave.bump, bumpScale: 0.2, roughness, metalness, envMapIntensity: 1.4 });
  const suit = cloth(0x27404c, 0.6);
  const trim = cloth(0xf0803a, 0.55);
  const tank = cloth(0xf2c33c, 0.32, 0.35);
  const rubber = cloth(0xf0803a, 0.45);
  const steel = cloth(0xb8c4c8, 0.3, 0.85);
  const skin = cloth(0xc98f6a, 0.7);
  const glass = new THREE.MeshStandardMaterial({ color: 0x0a2a30, roughness: 0.08, metalness: 0.2, map: weave.map, emissive: 0x2f8f90, emissiveIntensity: 0.35 });
  const lampGlass = new THREE.MeshStandardMaterial({ color: 0x3a2a10, map: weave.map, emissive: 0xffc868, emissiveIntensity: 2.6, roughness: 0.2 });
  const crook = cloth(0x9a7040, 0.8);

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  scene.add(group);
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, to: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    to.add(mesh);
    return mesh;
  };

  // Torso along z, head at +z.
  add(taperTube([[0, 0, -0.62], [0, 0.02, -0.2], [0, 0.05, 0.25], [0, 0.04, 0.62]], [0.2, 0.27, 0.36, 0.16], 14, 12), suit, body).scale.set(1.18, 0.86, 1);
  add(new THREE.TorusGeometry(0.29, 0.055, 8, 22), trim, body, 0, 0.01, -0.24).scale.set(1.18, 0.9, 1);
  for (const side of [-1, 1]) {
    add(new THREE.CapsuleGeometry(0.16, 0.72, 6, 14).rotateX(Math.PI / 2), tank, body, side * 0.18, 0.4, 0.04);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 10).rotateX(Math.PI / 2), steel, body, side * 0.18, 0.4, 0.58);
    add(taperTube([[side * 0.18, 0.42, 0.62], [side * 0.34, 0.4, 0.75], [side * 0.24, 0.12, 0.98]], [0.035, 0.035, 0.035], 6, 10), rubber, body);
    add(new THREE.BoxGeometry(0.07, 0.05, 0.7), trim, body, side * 0.3, 0.27, 0.12);
  }
  add(new THREE.BoxGeometry(0.56, 0.05, 0.09), steel, body, 0, 0.5, 0.2);
  const head = new THREE.Group();
  head.position.set(0, 0.1, 0.84);
  body.add(head);
  add(new THREE.SphereGeometry(0.23, 18, 14), suit, head);
  add(new THREE.SphereGeometry(0.19, 14, 10), skin, head, 0, -0.03, 0.08);
  add(new THREE.CapsuleGeometry(0.09, 0.2, 6, 12).rotateZ(Math.PI / 2), glass, head, 0, 0.05, 0.2);
  add(new THREE.TorusGeometry(0.235, 0.03, 6, 20), trim, head).rotation.x = 0.35;

  // Legs, each a thigh and a shin with a long fin.
  const legs = [-1, 1].map((side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.16, 0, -0.6);
    body.add(hip);
    add(taperTube([[0, 0, 0], [0, 0, -0.3], [0, 0, -0.6]], [0.15, 0.13, 0.1], 10, 6), suit, hip);
    const knee = new THREE.Group();
    knee.position.z = -0.58;
    hip.add(knee);
    add(taperTube([[0, 0, 0], [0, 0, -0.26], [0, 0, -0.5]], [0.1, 0.1, 0.07], 10, 6), suit, knee);
    add(new THREE.TorusGeometry(0.1, 0.03, 6, 14), trim, knee, 0, 0, -0.3);
    const fin = new THREE.Group();
    fin.position.z = -0.5;
    knee.add(fin);
    const shape = new THREE.Shape();
    shape.moveTo(-0.08, 0.05); shape.lineTo(-0.2, -0.72); shape.quadraticCurveTo(0, -0.62, 0.2, -0.72); shape.lineTo(0.08, 0.05); shape.closePath();
    add(new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 }).rotateX(Math.PI / 2), rubber, fin);
    return { hip, knee, fin, side };
  });
  // Left arm trails, right arm holds the crook out ahead.
  const trailing = new THREE.Group();
  trailing.position.set(-0.36, 0.05, 0.42);
  body.add(trailing);
  add(taperTube([[0, 0, 0], [-0.28, -0.05, -0.18], [-0.32, -0.08, -0.52]], [0.12, 0.09, 0.07], 9, 8), suit, trailing);
  add(new THREE.SphereGeometry(0.085, 10, 8), rubber, trailing, -0.32, -0.08, -0.58);
  const reaching = new THREE.Group();
  reaching.position.set(0.36, 0.05, 0.42);
  body.add(reaching);
  add(taperTube([[0, 0, 0], [0.24, -0.02, 0.2], [0.2, 0, 0.56]], [0.12, 0.09, 0.07], 9, 8), suit, reaching);
  add(new THREE.SphereGeometry(0.09, 10, 8), rubber, reaching, 0.2, 0, 0.6);
  add(taperTube([[0.22, 0.02, -0.5], [0.2, 0.02, 0.6], [0.2, 0.04, 1.35], [0.05, 0.06, 1.72], [-0.2, 0.06, 1.62], [-0.2, 0.04, 1.4]], [0.04, 0.042, 0.04, 0.036, 0.032, 0.03], 7, 30, 4), crook, reaching);
  const lamp = add(new THREE.SphereGeometry(0.15, 14, 10), lampGlass, reaching, -0.2, -0.02, 1.26);
  lamp.castShadow = false;
  add(new THREE.CylinderGeometry(0.06, 0.13, 0.09, 10), steel, reaching, -0.2, 0.14, 1.26);
  body.scale.setScalar(1.32);

  const lantern = new THREE.PointLight(0xffc27a, 34, 18, 1.45);
  scene.add(lantern);
  const beam = new THREE.SpotLight(0xffe2b0, 120, 24, 0.44, 0.75, 1.5);
  scene.add(beam, beam.target);
  const lampAt = new THREE.Vector3();
  let stroke = 0;
  let bank = 0;
  let pitch = 0;

  return {
    group, lantern, beam, lampAt,
    update(dt, pose) {
      const pace = pose.kicking ? 19 : 2.4 + pose.speed * 6.5;
      stroke += dt * pace;
      const reach = pose.kicking ? 0.62 : 0.14 + pose.speed * 0.3;
      for (const leg of legs) {
        const s = Math.sin(stroke + (leg.side > 0 ? Math.PI : 0));
        const late = Math.sin(stroke - 0.9 + (leg.side > 0 ? Math.PI : 0));
        leg.hip.rotation.x = s * reach * 0.8;
        leg.knee.rotation.x = late * reach * 0.7 - reach * 0.3;
        leg.fin.rotation.x = Math.sin(stroke - 1.7 + (leg.side > 0 ? Math.PI : 0)) * reach * 1.3;
      }
      bank += (Math.max(-0.5, Math.min(0.5, pose.turning * 0.12)) - bank) * Math.min(1, dt * 7);
      pitch += ((pose.speed > 0.1 ? 0.04 : -0.24) - pitch) * Math.min(1, dt * 3);
      body.rotation.set(pitch, 0, bank + Math.sin(stroke) * 0.05);
      body.position.y = Math.sin(pose.time * 1.3) * 0.09;
      head.rotation.y = Math.sin(pose.time * 0.7) * 0.14;
      reaching.rotation.set(-0.1 - pose.ringing * 0.35 * Math.sin(pose.ringing * 26), Math.sin(pose.time * 1.1) * 0.05 + pose.ringing * 0.3, 0);
      trailing.rotation.y = Math.sin(stroke * 0.5) * 0.16;
      lampGlass.emissiveIntensity = 1.9 + pose.ringing * 1.5;
      group.updateMatrixWorld(true);
      lamp.getWorldPosition(lampAt);
      // Held above the lamp it stands for, so what swims beside it is lit and not burnt out.
      lantern.position.set(lampAt.x, lampAt.y + 2.4, lampAt.z);
      beam.position.copy(lampAt);
      const yaw = group.rotation.y;
      beam.target.position.set(lampAt.x + Math.sin(yaw) * 9, lampAt.y - 3.4, lampAt.z + Math.cos(yaw) * 9);
    },
  };
}
