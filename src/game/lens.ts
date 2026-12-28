// The last touches on the picture: a glow on bright things, and one pass that
// darkens the corners, lets the water bend the view a little, runs a ripple out
// from a chime, a flare or a blow, and flushes the edges when the diver is
// bitten or short of air. Skipped at low quality.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Kit } from '../platform/kit/types';

const VERTEX = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAGMENT = `
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uBend;
uniform float uHurt;
uniform float uTide;
uniform float uAspect;
uniform vec4 uShock;
varying vec2 vUv;
void main() {
  vec2 edge = smoothstep(0.0, 0.06, vUv) * smoothstep(0.0, 0.06, 1.0 - vUv);
  vec2 bend = vec2(sin(vUv.y * 13.0 + uTime * 1.1), cos(vUv.x * 11.0 + uTime * 0.9)) * 0.0011 * uBend * edge.x * edge.y;
  vec2 off = (vUv - uShock.xy) * vec2(uAspect, 1.0);
  float far = length(off);
  float band = (far - uShock.z) * 13.0;
  bend -= (off / max(far, 0.001)) * exp(-band * band) * sin(band * 2.0 + 1.2) * uShock.w * 0.022;
  vec3 color = texture2D(tDiffuse, clamp(vUv + bend, 0.0, 1.0)).rgb;
  // Deeper, bluer shadows and fuller colour, so what glows stands off the sea.
  float light = dot(color, vec3(0.25, 0.6, 0.15));
  color = max(vec3(0.0), mix(vec3(light), color, 1.2));
  color *= mix(vec3(0.62, 0.86, 1.0), vec3(1.05, 1.02, 1.0), smoothstep(0.0, 0.42, light));
  float corner = smoothstep(0.32, 0.86, length((vUv - 0.5) * vec2(1.05, 1.0)));
  color = mix(color, color * vec3(0.8, 0.84, 1.42) + vec3(0.0, 0.004, 0.02), uTide * 0.8);
  color *= 1.0 - corner * (0.6 + uTide * 0.2);
  color = mix(color, vec3(0.5, 0.03, 0.06) * (0.35 + dot(color, vec3(0.4))), corner * uHurt);
  gl_FragColor = vec4(color, 1.0);
}`;

export interface Lens {
  /** 0 to 1. */
  hurt: { value: number };
  tide: { value: number };
  time: { value: number };
  /** Send a ripple through the picture from a point in the world. */
  shock(at: THREE.Vector3, strength: number): void;
  update(dt: number): void;
  render(renderer: THREE.WebGLRenderer): void;
}

export function createLens(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): Lens {
  const uniforms = {
    tDiffuse: { value: new THREE.Texture() },
    uTime: { value: 0 },
    uBend: { value: 1 },
    uHurt: { value: 0 },
    uTide: { value: 0 },
    uAspect: { value: 1.78 },
    uShock: { value: new THREE.Vector4(0.5, 0.5, 2, 0) },
  };
  const from = new THREE.Vector3();
  const size = new THREE.Vector2();
  let wide = 0;
  let tall = 0;
  let composer: EffectComposer | null = null;
  let samples = 0;
  /** Let go of the whole chain: its buffers, and those of each pass in it. */
  const drop = (): void => {
    if (!composer) return;
    for (const pass of composer.passes) pass.dispose();
    composer.dispose();
    composer = null;
  };
  return {
    hurt: uniforms.uHurt,
    tide: uniforms.uTide,
    time: uniforms.uTime,
    shock(at, strength) {
      if (kit.reducedMotion) return;
      from.copy(at).project(camera);
      uniforms.uShock.value.set(from.x * 0.5 + 0.5, from.y * 0.5 + 0.5, 0.02, strength);
    },
    update(dt) {
      const s = uniforms.uShock.value;
      s.z += dt * 1.15;
      s.w *= Math.max(0, 1 - dt * 3);
    },
    render(renderer) {
      if (kit.quality === 'low') { drop(); renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      const smooth = kit.quality === 'high' ? 4 : 0;
      if (smooth !== samples) drop();
      if (!composer) {
        samples = smooth;
        wide = size.x;
        tall = size.y;
        composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(wide, tall, { type: THREE.HalfFloatType, samples }));
        // Sizes here are already in pixels of the drawing buffer. Left alone, the composer would multiply them by the screen's pixel ratio again.
        composer.setPixelRatio(1);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.42, 0.55, 1.05));
        composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT })));
        composer.addPass(new OutputPass());
      }
      if (size.x !== wide || size.y !== tall) { wide = size.x; tall = size.y; composer.setSize(wide, tall); }
      uniforms.uAspect.value = camera.aspect;
      uniforms.uBend.value = kit.reducedMotion ? 0 : 1;
      composer.render();
    },
  };
}
