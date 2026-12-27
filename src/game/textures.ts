// Every texture in the game is painted here, in code, when the game starts.
// Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so the cove is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise, size x size values from 0 to 1. */
export function fbmField(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    const cell = size / period;
    for (let y = 0; y < size; y += 1) {
      const fy = y / cell;
      const y0 = Math.floor(fy) % period;
      const y1 = (y0 + 1) % period;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = x / cell;
        const x0 = Math.floor(fx) % period;
        const x1 = (x0 + 1) % period;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * period + x0];
        const b = lattice[y0 * period + x1];
        const c = lattice[y1 * period + x0];
        const d = lattice[y1 * period + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    period *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

type Rgb = [number, number, number];

/** Fills a square canvas from a function of its pixels. The function returns colour channels from 0 to 1. */
function paint(kit: Kit, size: number, pixel: (i: number, x: number, y: number) => Rgb): HTMLCanvasElement {
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const c = pixel(i, x, y);
      image.data[i * 4] = Math.max(0, Math.min(255, c[0] * 255));
      image.data[i * 4 + 1] = Math.max(0, Math.min(255, c[1] * 255));
      image.data[i * 4 + 2] = Math.max(0, Math.min(255, c[2] * 255));
      image.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export interface Relief { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

/** Sand combed into ripples by the current, with grit and broken shell. */
export function sandTextures(kit: Kit): Relief {
  const size = 512;
  const warp = fbmField(size, 3, 4, 11);
  const grain = fbmField(size, 64, 2, 12);
  const patch = fbmField(size, 4, 4, 13);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const wave = Math.sin((y / size) * Math.PI * 2 * 9 + (warp[i] - 0.5) * 26);
      height[i] = 0.5 + wave * 0.24 * Math.max(0.1, patch[i] * 2.6 - 0.75) + (grain[i] - 0.5) * 0.3;
    }
  }
  const map = paint(kit, size, (i) => {
    const s = 0.62 + (height[i] - 0.5) * 0.3 + (patch[i] - 0.5) * 0.35;
    const shell = grain[i] > 0.83 ? 0.22 : 0;
    return [0.86 * s + shell, 0.78 * s + shell, 0.6 * s + shell];
  });
  const bump = paint(kit, size, (i) => [height[i], height[i], height[i]]);
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** Reef rock: pitted, crusted with pink and rust growth. */
export function rockTextures(kit: Kit): Relief {
  const size = 512;
  const body = fbmField(size, 4, 6, 21);
  const crust = fbmField(size, 5, 4, 22);
  const pits = fbmField(size, 32, 3, 23);
  const map = paint(kit, size, (i) => {
    const s = 0.35 + body[i] * 0.95 - Math.max(0, pits[i] - 0.6) * 1.4;
    const pink = Math.min(1, Math.max(0, (crust[i] - 0.54) * 4)) * pits[i];
    const moss = Math.min(1, Math.max(0, (0.44 - crust[i]) * 4)) * pits[i];
    return [
      s * (0.56 + pink * 0.3 - moss * 0.12),
      s * (0.52 - pink * 0.06 + moss * 0.06),
      s * (0.5 + pink * 0.04 - moss * 0.18),
    ];
  });
  const bump = paint(kit, size, (i) => {
    const v = body[i] * 0.8 + 0.2 - Math.max(0, pits[i] - 0.58) * 1.6;
    return [v, v, v];
  });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** Coral skin: rows of small polyps. Pale, so each coral takes its own colour. */
export function coralTextures(kit: Kit): Relief {
  const size = 256;
  const noise = fbmField(size, 8, 3, 31);
  const cell = size / 16;
  const dot = (x: number, y: number): number => {
    const row = Math.floor(y / cell);
    const cx = ((x + (row % 2) * cell * 0.5) % cell) - cell / 2;
    const cy = (y % cell) - cell / 2;
    return Math.max(0, 1 - Math.hypot(cx, cy) / (cell * 0.46));
  };
  const map = paint(kit, size, (i, x, y) => { const v = 0.55 + dot(x, y) * 0.4 + (noise[i] - 0.5) * 0.4; return [v, v, v]; });
  const bump = paint(kit, size, (i, x, y) => { const v = dot(x, y) * 0.8 + noise[i] * 0.2; return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** A kelp blade: a pale midrib, crimped edges and blotches. Pale, so the plant's own colours show. */
export function kelpTextures(kit: Kit): Relief {
  const size = 256;
  const noise = fbmField(size, 6, 4, 41);
  const shape = (i: number, x: number, y: number): number => {
    const across = Math.abs(x / size - 0.5) * 2;
    const rib = Math.max(0, 1 - across * 9);
    const crimp = Math.sin((y / size) * Math.PI * 2 * 9 + across * 5) * 0.5 + 0.5;
    return 0.4 + rib * 0.4 + crimp * across * 0.35 + (noise[i] - 0.5) * 0.4;
  };
  const map = paint(kit, size, (i, x, y) => { const v = 0.45 + shape(i, x, y) * 0.65; return [v, v, v * 0.92]; });
  const bump = paint(kit, size, (i, x, y) => { const v = shape(i, x, y); return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** A jellyfish's bell, laid out round (x) and from crown to rim (y): ribs, a clover of veins and a bright hem. */
export function bellTextures(kit: Kit): Relief {
  const size = 256;
  const noise = fbmField(size, 8, 4, 45);
  const rib = (x: number): number => Math.pow(Math.abs(Math.cos((x / size) * Math.PI * 16)), 7);
  const shade = (i: number, x: number, y: number): number => {
    const down = y / size;
    const clover = Math.max(0, 1 - Math.abs(down - 0.2 - 0.07 * Math.sin((x / size) * Math.PI * 8)) * 16);
    const hem = Math.max(0, 1 - Math.abs(down - 0.72) * 14);
    return 0.16 + rib(x) * 0.3 * Math.min(1, down * 3) + clover * 0.65 + hem * 0.5 + (noise[i] - 0.5) * 0.3;
  };
  const map = paint(kit, size, (i, x, y) => { const v = shade(i, x, size - 1 - y); return [v * 1.05, v * 0.9, v * 1.15]; });
  const bump = paint(kit, size, (i, x) => { const v = 0.3 + rib(x) * 0.5 + noise[i] * 0.2; return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** Bony rings, for the seahorses. */
export function ringTextures(kit: Kit): Relief {
  const size = 128;
  const noise = fbmField(size, 8, 3, 51);
  const ring = (y: number): number => Math.pow(Math.abs(Math.sin((y / size) * Math.PI * 4)), 0.6);
  const map = paint(kit, size, (i, x, y) => { const v = 0.42 + ring(y) * 0.5 + (noise[i] - 0.5) * 0.25; return [v, v, v]; });
  const bump = paint(kit, size, (i, x, y) => { const v = ring(y) * 0.85 + noise[i] * 0.15; return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** The moray's hide: dark olive under a net of pale cells. */
export function eelTextures(kit: Kit): Relief {
  const size = 256;
  const edge = cellEdges(size, 9, 61);
  const noise = fbmField(size, 8, 3, 62);
  const map = paint(kit, size, (i) => {
    const line = Math.max(0, 1 - edge[i] * 5);
    const s = 0.7 + noise[i] * 0.6;
    return [(0.24 + line * 0.55) * s, (0.33 + line * 0.55) * s, (0.17 + line * 0.24) * s];
  });
  const bump = paint(kit, size, (i) => { const v = Math.min(1, edge[i] * 3) * 0.7 + noise[i] * 0.3; return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** Two rows of lights down the moray's back, each a soft spot. Black between, so only they glow. */
export function spotTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = paint(kit, size, (i, x, y) => {
    let v = 0;
    for (const [cx, cy, r] of [[0.14, 0.25, 0.12], [0.86, 0.25, 0.12], [0.07, 0.75, 0.08], [0.93, 0.75, 0.08], [0.23, 0.72, 0.07], [0.77, 0.72, 0.07]]) {
      v += Math.pow(Math.max(0, 1 - Math.hypot(x / size - cx, (y / size - cy) * 1.4) / r), 0.8);
    }
    return [v, v, v];
  });
  return finish(canvas, true, true);
}

/** Fish scales: overlapping rows, bright at the lip. Pale, so each shoal takes its own colour. */
export function scaleTextures(kit: Kit): Relief {
  const size = 128;
  const cell = size / 8;
  const scale = (x: number, y: number): number => {
    const row = Math.floor(y / cell);
    const cx = ((x + (row % 2) * cell * 0.5) % cell) - cell / 2;
    return Math.min(1, Math.hypot(cx, y % cell) / cell);
  };
  const map = paint(kit, size, (i, x, y) => { const v = 0.55 + scale(x, y) * 0.45; return [v, v, v]; });
  const bump = paint(kit, size, (i, x, y) => { const v = 1 - scale(x, y); return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** A manta's back: slate, scarred, with two pale shoulders. */
export function mantaTextures(kit: Kit): Relief {
  const size = 256;
  const noise = fbmField(size, 6, 5, 95);
  const map = paint(kit, size, (i, x, y) => {
    const u = Math.abs(x / size - 0.5) * 2;
    const v = 1 - y / size;
    const shoulder = Math.max(0, 1 - Math.hypot((u - 0.3) * 2.4, (v - 0.72) * 4.5)) * 0.75;
    const s = 0.12 + noise[i] * 0.16 + shoulder * 0.62;
    return [s * 0.82, s * 0.98, s * 1.12];
  });
  const bump = paint(kit, size, (i) => [noise[i], noise[i], noise[i]]);
  return { map: finish(map, false, true), bump: finish(bump, false, false) };
}

/** Woven rubber and cloth, for the diver's suit and gear. Pale, so each part takes its own colour. */
export function weaveTextures(kit: Kit): Relief {
  const size = 128;
  const noise = fbmField(size, 8, 3, 71);
  const weave = (x: number, y: number): number => 0.5 + 0.25 * Math.sin((x / size) * Math.PI * 32) + 0.25 * Math.sin((y / size) * Math.PI * 32);
  const map = paint(kit, size, (i, x, y) => { const v = 0.8 + weave(x, y) * 0.05 + (noise[i] - 0.5) * 0.35; return [v, v, v]; });
  const bump = paint(kit, size, (i, x, y) => { const v = weave(x, y); return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** Driftwood grain, for the pen posts. */
export function woodTextures(kit: Kit): Relief {
  const size = 256;
  const noise = fbmField(size, 4, 5, 81);
  const grain = (i: number, x: number): number => 0.5 + 0.5 * Math.sin((x / size) * Math.PI * 24 + noise[i] * 9);
  const map = paint(kit, size, (i, x) => { const s = 0.45 + grain(i, x) * 0.3 + noise[i] * 0.4; return [0.72 * s, 0.6 * s, 0.46 * s]; });
  const bump = paint(kit, size, (i, x) => { const v = grain(i, x); return [v, v, v]; });
  return { map: finish(map, true, true), bump: finish(bump, true, false) };
}

/** Distance to the nearest border between cells, for a tiling pattern of cells. 0 on a border. */
function cellEdges(size: number, cells: number, seed: number): Float32Array {
  const rand = makeRng(seed);
  const px = new Float32Array(cells * cells);
  const py = new Float32Array(cells * cells);
  for (let i = 0; i < px.length; i += 1) { px[i] = rand(); py[i] = rand(); }
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const fx = (x / size) * cells;
      const fy = (y / size) * cells;
      const cx = Math.floor(fx);
      const cy = Math.floor(fy);
      let near = 9;
      let next = 9;
      for (let j = -1; j <= 1; j += 1) {
        for (let i = -1; i <= 1; i += 1) {
          const k = ((cy + j + cells) % cells) * cells + ((cx + i + cells) % cells);
          const d = Math.hypot(cx + i + px[k] - fx, cy + j + py[k] - fy);
          if (d < near) { next = near; near = d; } else if (d < next) next = d;
        }
      }
      out[y * size + x] = next - near;
    }
  }
  return out;
}

/** The net of light the surface throws on the seabed. Two of these slide over each other in the shader. */
export function causticTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const edge = cellEdges(size, 6, 91);
  const canvas = paint(kit, size, (i) => { const v = Math.pow(Math.max(0, 1 - edge[i] * 1.5), 2.2); return [v, v, v]; });
  return finish(canvas, true, false);
}

/** Fishing net for the pens: cord on nothing. */
export function netTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = '#d9c9a0';
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (let i = -1; i <= 2; i += 1) {
    ctx.moveTo(i * 64 - 64, -64); ctx.lineTo(i * 64 + 128, 128);
    ctx.moveTo(i * 64 + 128, -64); ctx.lineTo(i * 64 - 64, 128);
  }
  ctx.stroke();
  return finish(canvas, true, true);
}

/** A soft round glow. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.25, 'rgba(255, 255, 255, 0.45)');
  g.addColorStop(0.6, 'rgba(255, 255, 255, 0.1)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, true);
}

/** A shaft of light from the surface: soft at both sides, fading as it goes down. */
export function shaftTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = paint(kit, 128, (i, x, y) => {
    const side = Math.sin((x / 127) * Math.PI);
    const v = side * side * Math.pow(1 - y / 127, 1.4) * Math.min(1, y / 40);
    return [v, v, v];
  });
  return finish(canvas, false, true);
}
