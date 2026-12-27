// The last touches on the picture: a glow on bright things, and one pass that
// darkens the corners, lets the water bend the view a little, and flushes the
// edges when the diver is bitten or short of air. Skipped at low quality.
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
varying vec2 vUv;
void main() {
  vec2 edge = smoothstep(0.0, 0.06, vUv) * smoothstep(0.0, 0.06, 1.0 - vUv);
  vec2 bend = vec2(sin(vUv.y * 13.0 + uTime * 1.1), cos(vUv.x * 11.0 + uTime * 0.9)) * 0.0011 * uBend * edge.x * edge.y;
  vec3 color = texture2D(tDiffuse, vUv + bend).rgb;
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
  render(renderer: THREE.WebGLRenderer): void;
}

export function createLens(kit: Kit, scene: THREE.Scene, camera: THREE.PerspectiveCamera): Lens {
  const uniforms = {
    tDiffuse: { value: new THREE.Texture() },
    uTime: { value: 0 },
    uBend: { value: 1 },
    uHurt: { value: 0 },
    uTide: { value: 0 },
  };
  const size = new THREE.Vector2();
  let wide = 0;
  let tall = 0;
  let composer: EffectComposer | null = null;
  return {
    hurt: uniforms.uHurt,
    tide: uniforms.uTide,
    time: uniforms.uTime,
    render(renderer) {
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      if (!composer) {
        composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.55, 0.65, 0.95));
        composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT })));
        composer.addPass(new OutputPass());
      }
      if (size.x !== wide || size.y !== tall) { wide = size.x; tall = size.y; composer.setSize(wide, tall); }
      uniforms.uBend.value = kit.reducedMotion ? 0 : 1;
      composer.render();
    },
  };
}
