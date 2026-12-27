// What the game draws on the kit's HUD canvas: where the open pens are and how
// full, where the moray and the crab are, where there is air, which way the
// seahorses out of view have gone, and what each thing the player did was worth.
// All of it stays inside the part of the view the kit leaves alone, which the
// kit reports every frame, so it fits a wide view and a phone held either way.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

export interface Marker {
  x: number; y: number; z: number;
  kind: 'pen' | 'shut' | 'moray' | 'crab' | 'vent' | 'seahorse';
  /** Beside the marker. */
  text: string;
}

const point = new THREE.Vector3();
const COLOR: Record<Marker['kind'], string> = { pen: '#ffc873', shut: '#7ff2cf', moray: '#ff8f9b', crab: '#ffa07f', vent: '#93e6ff', seahorse: '#ffe3a8' };

/** A few words that rise from where something happened. */
export interface Floater {
  x: number; y: number; z: number;
  text: string;
  color: string;
  /** Seconds since it appeared. */
  age: number;
}
export const FLOAT_TIME = 1.5;

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/** The words, on a dark plate that keeps them readable over anything the sea does behind them. */
function words(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, wide: number, line: number): void {
  const ink = ctx.fillStyle;
  const w = wide + 12;
  const h = line + 1;
  const r = h / 2;
  ctx.fillStyle = 'rgba(2, 16, 22, 0.8)';
  ctx.beginPath();
  ctx.arc(x - w / 2 + r, y, r, Math.PI / 2, Math.PI * 1.5);
  ctx.arc(x + w / 2 - r, y, r, -Math.PI / 2, Math.PI / 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = ink;
  ctx.fillText(text, x, y + 0.5);
}

interface Box { x: number; y: number; w: number; h: number }

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, camera: THREE.PerspectiveCamera, markers: Marker[], floaters: Floater[], still: boolean): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const wide = layout.shape === 'wide';
  const margin = wide ? 20 : 12;
  const left = layout.free.left + margin;
  const right = layout.free.right - margin;
  const low = layout.free.bottom - margin;
  const high = layout.free.top + margin;
  if (right - left < 60 || low - high < 40) return;

  ctx.font = `600 ${wide ? 15 : 13}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  const line = wide ? 22 : 20;
  const placed: Box[] = [];
  const clash = (b: Box): boolean => placed.some((p) => Math.abs(p.x - b.x) < (p.w + b.w) / 2 && Math.abs(p.y - b.y) < (p.h + b.h) / 2);

  ctx.textAlign = 'center';
  ctx.strokeStyle = 'rgba(2, 16, 22, 0.75)';
  ctx.lineWidth = 3.5;
  for (const f of floaters) {
    point.set(f.x, f.y, f.z).project(camera);
    if (point.z > 1) continue;
    const w = ctx.measureText(f.text).width;
    const x = (point.x * 0.5 + 0.5) * layout.width;
    const y = (0.5 - point.y * 0.5) * layout.height - (still ? 0 : f.age * 34);
    const box: Box = { x, y, w: w + 16, h: line + 4 };
    if (x - w / 2 - 6 < left || x + w / 2 + 6 > right || y < high + line || y > low - line || clash(box)) continue;
    placed.push(box);
    ctx.globalAlpha = Math.min(1, (FLOAT_TIME - f.age) * 2.5);
    ctx.fillStyle = f.color;
    words(ctx, f.text, x, y, w, line);
  }
  ctx.globalAlpha = 1;

  for (const marker of markers) {
    point.set(marker.x, marker.y, marker.z).applyMatrix4(camera.matrixWorldInverse);
    const behind = point.z > -0.1;
    const depth = Math.max(0.1, Math.abs(point.z));
    const half = Math.tan((camera.fov * Math.PI) / 360);
    let sx = layout.width / 2 + (point.x / (depth * half * camera.aspect)) * (layout.width / 2);
    let sy = layout.height / 2 - (point.y / (depth * half)) * (layout.height / 2);
    if (behind) sy = layout.height * 2;
    if (marker.kind === 'seahorse' && !behind && sx > 0 && sx < layout.width && sy > 0 && sy < layout.height) continue;
    const textWide = marker.text ? ctx.measureText(marker.text).width : 0;
    const inside = !behind && sx > left && sx < right && sy > high && sy < low;
    ctx.fillStyle = COLOR[marker.kind];
    ctx.strokeStyle = 'rgba(2, 16, 22, 0.75)';
    ctx.lineWidth = 3.5;

    if (inside) {
      // In view: only the words, over the thing itself.
      const box: Box = { x: Math.max(left + 6 + textWide / 2, Math.min(right - 6 - textWide / 2, sx)), y: Math.max(high + line / 2, sy), w: textWide + 16, h: line + 4 };
      if (clash(box)) continue;
      placed.push(box);
      ctx.textAlign = 'center';
      words(ctx, marker.text, box.x, box.y, textWide, line);
      continue;
    }

    // Out of view: an arrow at the edge, with the words on its inner side.
    const cx = (left + right) / 2;
    const cy = (low + high) / 2;
    const dx = sx - cx;
    const dy = sy - cy;
    const reach = 11;
    const scale = Math.min((right - left) / 2 - reach, 1e6) / Math.max(1, Math.abs(dx));
    const tall = ((low - high) / 2 - reach) / Math.max(1, Math.abs(dy));
    const k = Math.min(scale, tall);
    sx = cx + dx * k;
    sy = cy + dy * k;
    const onSide = scale < tall;
    const size = marker.kind === 'seahorse' ? 6 : 9;
    let box: Box = { x: sx, y: sy, w: size * 2 + 4, h: line };
    let textX = sx;
    let textY = sy;
    const settle = (): void => {
      if (!textWide) { box = { x: sx, y: sy, w: size * 2 + 4, h: size * 2 + 4 }; return; }
      if (onSide) {
        const way = dx > 0 ? -1 : 1;
        textX = sx + way * (reach + 12 + textWide / 2);
        textY = sy;
        box = { x: sx + way * (textWide / 2 + 9), y: sy, w: textWide + 44, h: line + 4 };
      } else {
        textX = Math.max(left + 6 + textWide / 2, Math.min(right - 6 - textWide / 2, sx));
        textY = sy + (dy > 0 ? -1 : 1) * (reach + 13);
        box = { x: textX, y: (sy + textY) / 2, w: Math.max(textWide, 20) + 16, h: line + 26 };
      }
    };
    settle();
    // Slide along the edge until it is clear of the others.
    const fromX = sx;
    const fromY = sy;
    for (let step = 1; step < 16 && clash(box); step += 1) {
      const slide = (step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2) * (onSide ? 14 : 26);
      if (onSide) sy = Math.max(high + reach, Math.min(low - reach, fromY + slide));
      else sx = Math.max(left + reach, Math.min(right - reach, fromX + slide));
      settle();
    }
    if (clash(box)) continue;
    placed.push(box);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.globalAlpha = marker.kind === 'seahorse' ? 0.8 : 1;
    ctx.beginPath();
    ctx.moveTo(size, 0);
    ctx.lineTo(-size * 0.7, -size * 0.8);
    ctx.lineTo(-size * 0.3, 0);
    ctx.lineTo(-size * 0.7, size * 0.8);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
    ctx.restore();
    if (textWide) {
      ctx.textAlign = 'center';
      words(ctx, marker.text, textX, textY, textWide, line);
    }
  }
}
