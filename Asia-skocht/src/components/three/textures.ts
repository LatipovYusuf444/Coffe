import * as THREE from "three";

/**
 * Procedural textures drawn on <canvas>. Generated once per page and shared,
 * so variant changes never allocate new GPU memory.
 * Proportions follow a real roll: 76 mm core ID, ~85 mm core OD, 120 mm roll OD.
 */
export const ROLL = {
  rInner: 0.633,
  rCore: 0.705,
  rOuter: 1,
  width: 0.8,
} as const;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  return { c, ctx };
}

function finish(canvas: HTMLCanvasElement, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Side of the roll: hundreds of wound layers as fine concentric rings (grayscale, tinted by material colour). */
function ringTexture(size = 1024) {
  const { c, ctx } = makeCanvas(size, size);
  const rand = seeded(7);
  const half = size / 2;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  const inner = (ROLL.rCore / ROLL.rOuter) * half;
  for (let r = inner; r < half; r += 1.15) {
    const v = 205 + Math.floor(rand() * 50);
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // A few slightly darker bands = natural winding tension variation.
  for (let i = 0; i < 9; i++) {
    const r = inner + rand() * (half - inner);
    ctx.strokeStyle = `rgba(0,0,0,${0.05 + rand() * 0.06})`;
    ctx.lineWidth = 2 + rand() * 5;
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Outermost wrap edge.
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(half, half, half - 2, 0, Math.PI * 2);
  ctx.stroke();
  return finish(c);
}

/** Kraft cardboard for the core: warm noise + fibres + spiral winding seam. */
function cardboardTexture(w = 512, h = 256) {
  const { c, ctx } = makeCanvas(w, h);
  const rand = seeded(19);
  ctx.fillStyle = "#b48a5a";
  ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rand() - 0.5) * 26;
    img.data[i] = Math.min(255, Math.max(0, (img.data[i] ?? 0) + n));
    img.data[i + 1] = Math.min(255, Math.max(0, (img.data[i + 1] ?? 0) + n * 0.85));
    img.data[i + 2] = Math.min(255, Math.max(0, (img.data[i + 2] ?? 0) + n * 0.6));
  }
  ctx.putImageData(img, 0, 0);
  for (let i = 0; i < 260; i++) {
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? "70,45,20" : "230,200,160"},${0.05 + rand() * 0.08})`;
    ctx.lineWidth = 0.6 + rand();
    const x = rand() * w;
    const y = rand() * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 20 + rand() * 50, y + (rand() - 0.5) * 3);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(60,38,16,0.35)";
  ctx.lineWidth = 2;
  for (let k = -1; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(k * (w / 2), h);
    ctx.lineTo(k * (w / 2) + w / 2, 0);
    ctx.stroke();
  }
  const tex = finish(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Neutral white map used by un-printed variants (keeps shader identical across variants). */
function blankTexture() {
  const { c, ctx } = makeCanvas(4, 4);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 4, 4);
  return finish(c);
}

/**
 * Generic print pattern for the “printed tape” demo. Deliberately abstract —
 * NOT a logo. Replace with the customer’s approved artwork when available.
 */
function printTexture(w = 1024, h = 256) {
  const { c, ctx } = makeCanvas(w, h);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  const tile = w / 4;
  for (let i = 0; i < 4; i++) {
    const x0 = i * tile;
    ctx.fillStyle = "#b38b51";
    ctx.fillRect(x0 + tile * 0.12, h * 0.2, tile * 0.5, h * 0.08);
    ctx.fillRect(x0 + tile * 0.12, h * 0.36, tile * 0.34, h * 0.08);
    ctx.fillStyle = "#1e2024";
    ctx.fillRect(x0 + tile * 0.12, h * 0.56, tile * 0.62, h * 0.18);
    ctx.fillStyle = "#b38b51";
    for (let k = 0; k < 6; k++) ctx.fillRect(x0 + tile * 0.12 + k * tile * 0.11, h * 0.82, tile * 0.06, h * 0.04);
  }
  const tex = finish(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

export interface TapeTextures {
  rings: THREE.Texture;
  cardboard: THREE.Texture;
  blank: THREE.Texture;
  print: THREE.Texture;
}

let cache: TapeTextures | null = null;
let users = 0;

/** Ref-counted shared textures; call `releaseTapeTextures` on unmount. */
export function acquireTapeTextures(): TapeTextures {
  if (!cache) {
    cache = { rings: ringTexture(), cardboard: cardboardTexture(), blank: blankTexture(), print: printTexture() };
  }
  users++;
  return cache;
}

export function releaseTapeTextures() {
  users = Math.max(0, users - 1);
  if (users === 0 && cache) {
    Object.values(cache).forEach((t) => t.dispose());
    cache = null;
  }
}
