"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { drawKids } from "./pixel-kids";
import { heroCube } from "./hero-cube";

/*
 * Pixel grass hill: the footer ground and the strip at the bottom of the home hero.
 *
 * Original scene, drawn procedurally (no sprites or images are copied from any
 * reference). The page has one low-resolution grid: each cell is CELL css px,
 * the canvas is only cols x rows real pixels, and CSS scales it up with
 * image-rendering: pixelated, so the pixels stay crisp and a frame is cheap.
 *
 * Per cell, computed once per resize:
 *   - a rolling, ragged hill silhouette (two octaves of 1D noise)
 *   - a brightness value: sunlit lime at the crest falling to deep green at the
 *     foot, plus broad patches, mid-scale mottling and per-cell grain
 *   - sparse wildflowers (bigger and denser toward the foreground), grass tufts
 *     on the lawn and blades along the crest
 * Per frame: a slow wind term is added to the brightness and re-quantized to the
 * five greens (so gusts roll across the lawn in dithered bands), flowers and
 * blade tips nudge a cell sideways in the gusts, and the pointer sends a ripple
 * through the grass. No scroll listener: an IntersectionObserver starts the
 * loop, and the hill rises into place the first time the footer comes into view.
 *
 * Greens come from --grass-0 (deep) .. --grass-4 (lit) in globals.css, so dark
 * mode is just a different palette. Props tune one scene per use: how dark the
 * foot gets (shade), how high the crest sits, flower density, and whether the
 * rise waits for the home intro to start (the hero strip does). Reduced motion: one static frame, no rise,
 * no pointer ripple.
 */

const CELL_DESKTOP = 4; // css px per cell
const CELL_MOBILE = 3;
const FPS = 15; // chunky on purpose, and cheap
const RISE_FPS = 30;
const RISE_MS = 1500;
const SEED = 7;
const FLOWER_COLORS = [0xf2c94c, 0xf2c94c, 0xe4694a, 0xb7a4e8]; // butter, coral, lilac
const RIPPLE_RADIUS = 15; // cells
const THRESHOLDS = [0.2, 0.38, 0.56, 0.74]; // brightness cut points for the five greens
const SKY_ROWS = 62; // rows of sky layer above the hill, where the kites fly (kids only)

function hash(x: number, y: number, s: number) {
  let h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1) ^ Math.imul(s | 0, 0x3c6ef372);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, y: number, s: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, s);
  const b = hash(xi + 1, yi, s);
  const c = hash(xi, yi + 1, s);
  const d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** "#rrggbb" or a 0xrrggbb number to the little-endian ABGR word ImageData uses. */
function abgr(c: string | number) {
  const n = typeof c === "number" ? c : parseInt(c.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}

type Mark = { x: number; y: number; h: number; tone: number };
type Flower = { x: number; y: number; size: number; color: number };

type PixelGrassProps = {
  className?: string;
  /** How far the greens darken from crest to foot (0 = flat lit, 0.62 = footer). */
  shade?: number;
  /** Crest height as a share of the box, measured from the top. */
  crest?: number;
  /** Multiplier on wildflower density. */
  flowerScale?: number;
  /** Hold the rise until the home intro starts (html[data-intro="armed"]). */
  waitForIntro?: boolean;
  /** Tiny pixel kids in sandos jog along the ridge flying kites (pixel-kids.ts); the kites use a sky layer above the box. Not drawn under reduced motion. */
  kids?: boolean;
  /** Erode away outside the hero's shrinking square as the scroll scene closes in (hero-cube.ts), the way the clouds do. */
  dissolve?: boolean;
  children?: ReactNode;
};

export default function PixelGrass({
  className = "site-footer-grass",
  shade = 0.62,
  crest = 0.3,
  flowerScale = 1,
  waitForIntro = false,
  kids = false,
  dissolve = false,
  children,
}: PixelGrassProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skyRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let cols = 0;
    let rows = 0;
    let cell = CELL_DESKTOP;
    let img: ImageData | null = null;
    let buf: Uint32Array | null = null;
    const skyCtx = skyRef.current?.getContext("2d") ?? null;
    let skyImg: ImageData | null = null;
    let skyBuf: Uint32Array | null = null;
    let baseV = new Float32Array(0); // brightness before wind
    let mask = new Uint8Array(0); // 1 where the hill exists
    let edge = new Float32Array(0); // crest row per column
    let blades: Mark[] = [];
    let tufts: Mark[] = [];
    let flowers: Flower[] = [];
    const greens = new Uint32Array(5);
    const flowerWords = FLOWER_COLORS.map(abgr);

    let visible = false;
    let raf = 0;
    let lastDraw = -Infinity;
    let riseFrom: number | null = null; // set when the footer first comes into view
    let risen = reduced;
    const ptr = { x: -999, y: -999, power: 0, target: 0 };
    const born = performance.now();
    let waiting = waitForIntro && !reduced && root.dataset.intro === "armed";
    const onIntroRun = () => {
      waiting = false;
      if (visible && riseFrom === null) riseFrom = performance.now();
      redrawNow();
    };
    if (waiting) root.addEventListener("intro:run", onIntroRun, { once: true });

    const readPalette = () => {
      const s = getComputedStyle(wrap);
      for (let i = 0; i < 5; i++) greens[i] = abgr(s.getPropertyValue(`--grass-${i}`).trim() || "#4a7a22");
    };

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      cell = rect.width < 640 ? CELL_MOBILE : CELL_DESKTOP;
      cols = Math.ceil(rect.width / cell);
      rows = Math.ceil(rect.height / cell);
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * cell}px`;
      canvas.style.height = `${rows * cell}px`;
      img = ctx.createImageData(cols, rows);
      buf = new Uint32Array(img.data.buffer);
      const sky = skyRef.current;
      if (kids && sky && skyCtx) {
        sky.width = cols;
        sky.height = SKY_ROWS;
        sky.style.width = `${cols * cell}px`;
        sky.style.height = `${SKY_ROWS * cell}px`;
        skyImg = skyCtx.createImageData(cols, SKY_ROWS);
        skyBuf = new Uint32Array(skyImg.data.buffer);
      }
      baseV = new Float32Array(cols * rows);
      mask = new Uint8Array(cols * rows);
      edge = new Float32Array(cols);
      blades = [];
      tufts = [];
      flowers = [];

      // Crest: a broad swell, a shorter bump, and a slight tilt.
      for (let x = 0; x < cols; x++) {
        edge[x] =
          rows * crest +
          (noise(x / (cols * 0.3), 3.1, SEED) - 0.5) * rows * 0.34 +
          (noise(x / (cols * 0.09), 9.7, SEED + 1) - 0.5) * rows * 0.1 -
          (x / cols - 0.5) * rows * 0.1;
      }

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const e = edge[x];
          // Ragged crest: the first rows below the line are a coin flip.
          if (y + (hash(x, y, SEED + 2) - 0.5) * 1.6 < e) continue;
          const i = y * cols + x;
          mask[i] = 1;
          const d = Math.min(1, Math.max(0, (y - e) / Math.max(1, rows - e)));
          const rim = d < 0.07 ? 0.18 * (1 - d / 0.07) : 0;
          const patches = noise(x / (cols * 0.12), y / (rows * 0.5), SEED + 3) - 0.5;
          const mottle = noise(x / 6, y / 3, SEED + 4) - 0.5;
          const grain = hash(x, y, SEED + 5) - 0.5;
          baseV[i] = 0.78 - shade * d + patches * 0.5 + mottle * 0.4 + grain * 0.3 + rim;
        }
      }

      // Blades along the crest, softening the silhouette.
      for (let x = 0; x < cols; x++) {
        if (hash(x, 1, SEED + 6) < 0.3) {
          blades.push({
            x,
            y: Math.round(edge[x]),
            h: 1 + Math.floor(hash(x, 2, SEED + 6) * 2.4),
            tone: hash(x, 3, SEED + 6) < 0.5 ? 3 : 4,
          });
        }
      }

      // Tufts scattered on the lawn, taller toward the foreground.
      const tuftCount = Math.round(cols / 9);
      for (let n = 0; n < tuftCount; n++) {
        const x = Math.floor(hash(n, 4, SEED + 7) * cols);
        const e = edge[x];
        const depth = 0.12 + hash(n, 5, SEED + 7) * 0.85;
        tufts.push({
          x,
          y: Math.min(rows - 1, Math.round(e + depth * (rows - e))),
          h: 2 + Math.floor(depth * 3),
          tone: hash(n, 6, SEED + 7) < 0.55 ? 1 : 4,
        });
      }

      // Wildflowers: sparse behind, denser and larger in front.
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (!mask[y * cols + x]) continue;
          const e = edge[x];
          const d = (y - e) / Math.max(1, rows - e);
          if (d < 0.05) continue;
          if (x * cell < 340 && (rows - y) * cell < 110) continue; // keep the credit line clear
          if (hash(x, y, SEED + 8) >= (0.0015 + 0.008 * Math.pow(d, 1.5)) * flowerScale) continue;
          flowers.push({
            x,
            y,
            size: d > 0.7 ? 2 : 1,
            color: flowerWords[Math.floor(hash(x, y, SEED + 9) * flowerWords.length)],
          });
        }
      }

      readPalette();
    };

    const toneOf = (v: number) => {
      let t = 0;
      for (const th of THRESHOLDS) if (v >= th) t++;
      return t;
    };

    const put = (x: number, y: number, word: number) => {
      if (!buf || x < 0 || y < 0 || x >= cols || y >= rows) return;
      buf[y * cols + x] = word;
    };

    const draw = (now: number) => {
      if (!img || !buf) return;
      const t = reduced ? 0 : (now - born) / 1000;

      // Rise: the whole scene slides up from below the fold.
      let rise = 0;
      if (!risen) {
        if (riseFrom === null) {
          buf.fill(0);
          ctx.putImageData(img, 0, 0);
          return;
        }
        const k = Math.min(1, (now - riseFrom) / RISE_MS);
        rise = Math.round((1 - (1 - Math.pow(1 - k, 3))) * rows * 0.7);
        if (k >= 1) risen = true;
      }

      // Pointer ripple eases in and out.
      ptr.power += (ptr.target - ptr.power) * 0.18;
      const rippling = !reduced && ptr.power > 0.02;

      buf.fill(0);
      for (let y = rise; y < rows; y++) {
        const sy = y - rise;
        for (let x = 0; x < cols; x++) {
          const si = sy * cols + x;
          if (!mask[si]) continue;
          let v = baseV[si];
          if (!reduced) {
            v += 0.1 * Math.sin(x * 0.05 + sy * 0.03 - t * 1.4) + 0.06 * Math.sin(x * 0.013 - t * 0.5);
          }
          if (rippling) {
            const dx = x - ptr.x;
            const dy = (y - ptr.y) * 1.6; // the hill is seen at a slant, so rings are wider than tall
            const dist = Math.hypot(dx, dy);
            if (dist < RIPPLE_RADIUS) {
              const fall = 1 - dist / RIPPLE_RADIUS;
              v += Math.sin(dist * 0.7 - t * 7) * 0.28 * fall * fall * ptr.power;
            }
          }
          buf[y * cols + x] = greens[toneOf(v)];
        }
      }

      const sway = (x: number, y: number) => {
        if (reduced) return 0;
        const s = Math.sin(x * 0.05 + y * 0.03 - t * 1.4);
        return s > 0.55 ? 1 : s < -0.7 ? -1 : 0;
      };

      for (const b of blades) {
        const lean = sway(b.x, b.y);
        for (let k = 1; k <= b.h; k++) put(b.x + (k === b.h ? lean : 0), b.y - k + rise, greens[b.tone]);
      }
      for (const u of tufts) {
        const lean = sway(u.x, u.y);
        for (let k = 0; k < u.h; k++) {
          const top = k === u.h - 1;
          put(u.x + (top ? lean : 0), u.y - k + rise, greens[top ? Math.min(4, u.tone + 1) : u.tone]);
        }
      }
      for (const f of flowers) {
        const lean = sway(f.x, f.y);
        for (let dy = 0; dy < f.size; dy++) for (let dx = 0; dx < f.size; dx++) put(f.x + dx + lean, f.y + dy + rise, f.color);
      }

      // Scroll scene: the grass empties into the hero's square with the same rule as the clouds
      // (hero-sky.tsx): outside the square a cell survives less and less the farther it is.
      const erode = (data: Uint32Array, w: number, h: number, el: HTMLCanvasElement, sec: DOMRect) => {
        const r = el.getBoundingClientRect();
        const ox = r.left - sec.left;
        const oy = r.top - sec.top;
        const px = r.width / w;
        const py = r.height / h;
        const c = heroCube;
        for (let y = 0; y < h; y++) {
          const Y = oy + (y + 0.5) * py;
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            if (!data[i]) continue;
            const X = ox + (x + 0.5) * px;
            const d = Math.max(Math.abs(X - c.x), Math.abs(Y - c.y));
            if (d <= c.r) continue;
            const away = (d - c.r) / (c.band * 2.4); // the grass sits far below the square: stretch the band so it erodes over the whole closing in
            const thin = away * 1.3 + (noise(X / 90, Y / 90, SEED + 41) - 0.5) * 0.5 * Math.min(1, away) + c.bias;
            if (thin + (hash(x, y, SEED + 61) - 0.5) * 0.7 > 0.45) data[i] = 0;
          }
        }
      };
      const dissolving = dissolve && !reduced && heroCube.active;
      const secRect = dissolving ? (wrap.closest(".hero-sky-section")?.getBoundingClientRect() ?? null) : null;

      if (skyImg && skyBuf && skyCtx) {
        skyBuf.fill(0);
        if (kids && !reduced && risen) {
          // y < 0 lands on the sky layer above the hill
          const putKid = (x: number, y: number, word: number) => {
            if (y >= 0) return put(x, y, word);
            const sy = y + SKY_ROWS;
            if (!skyBuf || x < 0 || x >= cols || sy < 0) return;
            skyBuf[sy * cols + x] = word;
          };
          drawKids({ t, cols, rows, edge, rise, put: putKid });
        }
        if (secRect && skyRef.current) erode(skyBuf, cols, SKY_ROWS, skyRef.current, secRect);
        skyCtx.putImageData(skyImg, 0, 0);
      }

      if (secRect && buf) erode(buf, cols, rows, canvas, secRect);
      ctx.putImageData(img, 0, 0);
    };

    let seenRev = -1;
    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const fps = !risen && riseFrom !== null ? RISE_FPS : FPS;
      // while the scroll scene runs, follow it frame by frame instead of at the chunky 15 fps
      const follow = dissolve && heroCube.rev !== seenRev;
      if (follow || now - lastDraw >= 1000 / fps - 1) {
        lastDraw = now;
        seenRev = heroCube.rev;
        draw(now);
      }
      if (!reduced) raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const redrawNow = () => {
      lastDraw = -Infinity;
      if (reduced) draw(performance.now());
      kick();
    };

    build();
    if (reduced) draw(performance.now());

    const resize = new ResizeObserver(() => {
      build();
      redrawNow();
    });
    resize.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          if (riseFrom === null && !waiting) riseFrom = performance.now();
          redrawNow();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(wrap);

    // next-themes flips a class on <html>; repaint with the new greens.
    const theme = new MutationObserver(() => {
      readPalette();
      redrawNow();
    });
    theme.observe(root, { attributes: true, attributeFilter: ["class"] });

    const onVisibility = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = (e.clientX - r.left) / cell;
      ptr.y = (e.clientY - r.top) / cell;
      ptr.target = 1;
    };
    const onLeave = () => {
      ptr.target = 0;
    };
    if (!reduced) {
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("intro:run", onIntroRun);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [shade, crest, flowerScale, waitForIntro, kids, dissolve]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="pixel-grass-canvas" aria-hidden />
      {kids && <canvas ref={skyRef} className="pixel-grass-sky" aria-hidden />}
      {children}
    </div>
  );
}
