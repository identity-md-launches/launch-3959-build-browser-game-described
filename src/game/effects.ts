// Effects that belong to no one thing: the soft rings that show how far a sound
// or a light reaches, and the dark patch under whatever stands or hangs over
// the sand, which keeps it on the ground when shadows are turned off.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seabed } from './layout';
import { glowTexture } from './textures';

const RING_VERTEX = `
varying vec2 vAt;
void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const RING_FRAGMENT = `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTurn;
uniform float uBeads;
varying vec2 vAt;
void main() {
  float r = length(vAt);
  float line = smoothstep(0.955, 0.985, r) * (1.0 - smoothstep(0.988, 1.0, r));
  float haze = pow(smoothstep(0.6, 0.99, r), 4.0) * (1.0 - smoothstep(0.985, 1.0, r)) * 0.09;
  float bead = 0.35 + 0.65 * smoothstep(-0.25, 0.45, sin(atan(vAt.y, vAt.x) * uBeads + uTurn));
  gl_FragColor = vec4(uColor * (line * (uBeads > 0.5 ? bead : 1.0) + haze) * uOpacity, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Ring {
  mesh: THREE.Mesh;
  opacity: { value: number };
  /** Radians the beads have run round. */
  turn: { value: number };
  /** 0 as it sets out, 1 when it is spent. */
  age: number;
}

/** A ring of light one unit across the radius, seen through everything. beads breaks its line up. */
export function makeRing(scene: THREE.Scene, color: number, beads = 0): Ring {
  const uniforms = { uColor: { value: new THREE.Color(color) }, uOpacity: { value: 0 }, uTurn: { value: 0 }, uBeads: { value: beads } };
  const material = new THREE.ShaderMaterial({ uniforms, vertexShader: RING_VERTEX, fragmentShader: RING_FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.RingGeometry(0.58, 1, 96).rotateX(-Math.PI / 2), material);
  mesh.visible = false;
  mesh.renderOrder = 3;
  scene.add(mesh);
  return { mesh, opacity: uniforms.uOpacity, turn: uniforms.uTurn, age: 1 };
}

const FLAT = new THREE.Vector3(0, 1, 0);

/** Lays a dark patch on the slope of the seabed at a point. */
export function patchMatrix(out: THREE.Matrix4, x: number, z: number, wide: number, long = wide, heading = 0): THREE.Matrix4 {
  const slope = new THREE.Vector3(seabed(x - 0.6, z) - seabed(x + 0.6, z), 1.2, seabed(x, z - 0.6) - seabed(x, z + 0.6)).normalize();
  const spin = new THREE.Quaternion().setFromUnitVectors(FLAT, slope).multiply(new THREE.Quaternion().setFromAxisAngle(FLAT, heading));
  return out.compose(new THREE.Vector3(x, seabed(x, z) + 0.09, z), spin, new THREE.Vector3(wide, 1, long));
}

/** The patches under everything that moves. Call begin, put each one, then end. */
export class Patches {
  private mesh: THREE.InstancedMesh;
  private material: THREE.MeshBasicMaterial;
  private matrix = new THREE.Matrix4();
  private used = 0;
  private most: number;

  constructor(kit: Kit, scene: THREE.Scene, most: number) {
    this.most = most;
    this.material = patchMaterial(kit);
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), this.material, most);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1;
    scene.add(this.mesh);
  }

  begin(): void { this.used = 0; }

  put(x: number, z: number, wide: number, long = wide, heading = 0): void {
    if (this.used >= this.most || wide <= 0) return;
    this.mesh.setMatrixAt(this.used, patchMatrix(this.matrix, x, z, wide, long, heading));
    this.used += 1;
  }

  /** soft is true when real shadows are drawn as well. */
  end(soft: boolean): void {
    this.material.opacity = soft ? 0.42 : 0.85;
    this.mesh.count = this.used;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export function patchMaterial(kit: Kit): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x000a0e, transparent: true, opacity: 0.6, depthWrite: false });
}
