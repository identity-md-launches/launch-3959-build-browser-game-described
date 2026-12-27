// The sea's own light, added to three's standard materials: caustics on
// whatever faces up, kelp that sways with the current and leans away from the
// diver, and kelp that thins out where it would hide them from above.
import * as THREE from 'three';

// Where a surface folds to nothing its normal has no length, the light on it is
// not a number, and the glow pass spreads that one pixel into a white flood.
// Every lit material gets a normal it can use.
THREE.ShaderChunk.normal_fragment_maps += '\nif (!(dot(normal, normal) > 0.0001)) normal = vec3(0.0, 0.0, 1.0);\n';

export interface SeaUniforms {
  uTime: { value: number };
  uFocus: { value: THREE.Vector3 };
  uCaustic: { value: THREE.Texture };
  uCausticLight: { value: THREE.Color };
  /** 0 in slack water, 1 as the tide turns: how hard the kelp leans. */
  uSurge: { value: number };
  /** Where the moray is while it is out, or far below the seabed. Kelp thins over it, but less. */
  uHunter: { value: THREE.Vector3 };
}

export interface SeaOptions {
  caustics?: boolean;
  /** Bend with the current. The geometry is one unit tall. */
  sway?: boolean;
  /** How far it bends, 1 for kelp. */
  bend?: number;
  /** Thin out between the camera and the diver. */
  thin?: boolean;
  /** Let the vertex and instance colours drive the glow too. */
  glow?: boolean;
}

const SWAY = `
#include <begin_vertex>
#ifdef USE_INSTANCING
{
  vec3 root = instanceMatrix[3].xyz;
  float k = clamp(position.y, 0.0, 1.0);
  float phase = root.x * 0.16 + root.z * 0.13;
  vec3 lean = vec3(sin(uTime * 0.8 + phase + k * 2.6), 0.0, cos(uTime * 0.62 + phase * 1.3 + k * 2.1)) * k * k * vec3(1.15, 0.0, 0.8);
  lean.x += k * k * (0.7 + uSurge * (2.0 + sin(uTime * 1.7 + phase * 0.6) * 0.8));
  lean.z += k * k * uSurge * 1.1;
  vec2 away = root.xz - uFocus.xz;
  float near = 1.0 - smoothstep(0.4, 4.6, length(away));
  lean.xz += normalize(away + vec2(0.001)) * near * k * 2.6;
  lean *= SEA_BEND;
  transformed += inverse(mat3(instanceMatrix)) * lean;
}
#endif
`;

const WORLD = `
#include <project_vertex>
{
  vec4 seaPoint = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    seaPoint = instanceMatrix * seaPoint;
  #endif
  vSea = (modelMatrix * seaPoint).xyz;
}
`;

const THIN = `
#include <clipping_planes_fragment>
{
  vec3 line = uFocus - cameraPosition;
  float t = clamp(dot(vSea - cameraPosition, line) / dot(line, line), 0.0, 1.0);
  float gap = distance(vSea, cameraPosition + line * t);
  float keep = max(smoothstep(2.6, 7.0, gap), 1.0 - smoothstep(uFocus.y - 1.6, uFocus.y + 0.4, vSea.y));
  vec3 other = uHunter - cameraPosition;
  float along = clamp(dot(vSea - cameraPosition, other) / dot(other, other), 0.0, 1.0);
  float beside = distance(vSea, cameraPosition + other * along);
  keep = min(keep, max(0.38 + smoothstep(1.4, 4.2, beside), 1.0 - smoothstep(uHunter.y - 1.0, uHunter.y + 0.6, vSea.y)));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  if (keep < grain + 0.02) discard;
}
`;

const LIGHT = `
#include <emissivemap_fragment>
#ifdef SEA_GLOW
  totalEmissiveRadiance *= vColor.rgb;
#endif
#ifdef SEA_CAUSTICS
{
  float slow = uTime * 0.021;
  float a = texture2D(uCaustic, vSea.xz * 0.075 + vec2(slow, slow * 0.7)).r;
  float b = texture2D(uCaustic, vSea.xz * 0.092 + vec2(-slow * 0.8, slow * 0.5) + 0.37).r;
  vec3 seaFacing = normalize(cross(dFdx(vSea), dFdy(vSea)));
  totalEmissiveRadiance += diffuseColor.rgb * uCausticLight * (pow(min(a, b), 1.25) * 1.5 + a * b * 0.7) * smoothstep(0.1, 0.8, abs(seaFacing.y));
}
#endif
`;

/** Gives a material the sea's light. Returns the same material. */
export function sea<T extends THREE.MeshStandardMaterial | THREE.MeshDepthMaterial>(material: T, u: SeaUniforms, options: SeaOptions): T {
  const key = `sea-${options.caustics ? 1 : 0}${options.sway ? 1 : 0}${options.thin ? 1 : 0}${options.glow ? 1 : 0}-${options.bend ?? 1}`;
  material.customProgramCacheKey = () => key;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = u.uTime;
    shader.uniforms.uFocus = u.uFocus;
    shader.uniforms.uCaustic = u.uCaustic;
    shader.uniforms.uCausticLight = u.uCausticLight;
    shader.uniforms.uSurge = u.uSurge;
    shader.uniforms.uHunter = u.uHunter;
    const names = 'uniform float uTime;\nuniform vec3 uFocus;\nvarying vec3 vSea;\n';
    shader.vertexShader = `#define SEA_BEND ${(options.bend ?? 1).toFixed(3)}\n` + names + 'uniform float uSurge;\n' + shader.vertexShader.replace('#include <project_vertex>', WORLD);
    if (options.sway) shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', SWAY);
    const flags = `${options.caustics ? '#define SEA_CAUSTICS\n' : ''}${options.glow ? '#define SEA_GLOW\n' : ''}`;
    shader.fragmentShader = flags + names + 'uniform sampler2D uCaustic;\nuniform vec3 uCausticLight;\nuniform vec3 uHunter;\n' + shader.fragmentShader.replace('#include <emissivemap_fragment>', LIGHT);
    if (options.thin) shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>', THIN);
  };
  return material;
}
