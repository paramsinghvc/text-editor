import { PAGE } from '../constants/page';

// Singletons for first time initalization
let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;

function ensureCtx() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    ctx = canvas.getContext('2d');
  }
  if (ctx) {
    ctx.font = `${PAGE.font.size}px ${PAGE.font.family}`;
  }
  return ctx!;
}

export function measureTextWidth(text: string): number {
  const c = ensureCtx();
  const m = c.measureText(text);
  return m.width;
}
