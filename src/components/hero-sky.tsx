"use client";

import { useEffect, useRef } from "react";
import { heroCube } from "./hero-cube";

/*
 * Ambient pixel sky behind the home hero.
 *
 * The sky is a set of cumulus clouds: each cloud is a row of overlapping
 * "puffs" (big in the middle, small at the ends), softly unioned so
 * neighbours merge into one outline. Top clouds hang down from above the
 * viewport. Only the top edge has clouds now: the bottom of the hero is a pixel
 * grass strip (pixel-grass.tsx), and the clouds are scaled down to sit in
 * proportion with it.
 * The field is sampled on a grid of square cells and quantized to five tones:
 * white, light/white checker, light, deep/light checker, deep. That gives the
 * stepped, layered contour rings of the reference. A little low-frequency
 * noise breaks up the interiors, sparse erosion punches crisp holes and gaps,
 * and each cloud sheds a few detached fragments past its rim. The copy always
 * sits in a cloud-shaped clearing (noise-warped ellipse). Everything drifts left slowly and wraps.
 *
 * On load the clouds condense out of the white page: a "fog" pulls every cell
 * toward white, then eases off over REVEAL_MS, starting at the middle and
 * rippling outward. Colors come from --sky-deep / --sky-mid / --sky-pale.
 * Under reduced motion it renders once, static, with no reveal.
 *
 * Scroll scene (hero-scene.tsx writes --p, 0 to 1, on the section while the hero is
 * pinned): the sky closes in on the headline, then contracts into a single
 * square cloud that flies into the slot inside the second headline and stays
 * there. Everything outside the shrinking square dissolves cell by cell, and the hero
 * grass dissolves with the same rule (hero-cube.ts shares the square's geometry with
 * pixel-grass.tsx), so the clouds and the grass empty into the square together. The
 * square turns into grass on its way (cell by cell) so it lands as a green block the
 * kids sit on (hero-perch.tsx).
 */

const CELL = 8; // css px per sky cell: two grass cells, so the clouds read in proportion with the grass strip
const CELL_PHONE = 6;
const SKY_SCALE = 0.36; // everything cloud-sized (puffs, noise features) is the original 22px-cell design times this
const CHECK = 2; // css px per checker square
const SEED = 11;
const DRIFT_SECONDS = 70; // time for the sky to travel one hero width
const FPS = 24; // the drift is chunky on purpose; also keeps CPU low
const THRESHOLDS = [0.1, 0.5, 0.7, 0.8]; // white | light checker | light | deep checker | deep. Wide light bands, small deep cores (tone mix measured from the reference)
const STRETCH = 1.7; // puffs are this much wider than tall
const TEXTURE = 0.5; // interior breakup (only applied where there is cloud)
const EROSION = 2; // eats holes and gaps into the thin outer parts of each cloud
const CLEAR_PAD_X = 64; // clearing reaches this far past the copy, css px
const CLEAR_PAD_Y = 44;
const CLEAR_WARP = 0.5; // how lumpy the clearing edge is
const LIFT_BAND = 0.6; // fringe outside the clearing that thins the clouds
const LIFT = 0.5;
// Scroll scene timing, in --p units (see hero-scene.tsx)
const GATHER_FROM = 0.08; // the sky starts contracting
const GATHER_SPAN = 0.34; // ...and is a single square by here
const FLY_FROM = 0.55; // the square starts travelling to the headline slot
const FLY_SPAN = 0.25;
const GREEN_FROM = 0.5; // the square starts turning to grass as it sets off for the headline...
const GREEN_SPAN = 0.28; // ...and is all grass a little before it lands
const BLEED = 0; // the sky stays inside the hero now; the grass strip owns the bottom edge
const TAPER_PX = 150; // the sky thins out over the last stretch of the bleed, ending in a ragged edge
// Load reveal (intro-config.ts documents how it lines up with the headline)
const REVEAL_MS = 1200;
const REVEAL_FOG = 1.3; // enough to push every cell to white at the start
const REVEAL_SPREAD = 0.6; // share of the reveal the outward ripple takes to reach the corners
const REVEAL_FPS = 60; // smooth while condensing, then back to the chunky drift FPS

declare global {
  interface Window {
    __introStart?: number;
  }
}

type Clearing = { cx: number; cy: number; rx: number; ry: number };
type Puff = { x: number; y: number; r2: number };

function hash(x: number, y: number, s: number) {
  let h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1) ^ Math.imul(s | 0, 0x3c6ef372);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, y: number, s: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi, s);
  const b = hash(xi + 1, yi, s);
  const c = hash(xi, yi + 1, s);
  const d = hash(xi + 1, yi + 1, s);
  const top = a + (b - a) * u;
  return top + (c + (d - c) * u - top) * v;
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Lays out the cumulus clouds along the top and bottom edges, over one wrap period. */
function buildSky(w: number, h: number) {
  const rand = seeded(SEED);
  const period = Math.max(w, 960) * 1.5;
  const scale = SKY_SCALE * Math.min(1, Math.max(0.7, w / 1440)); // smaller clouds on phones
  const puffs: Puff[] = [];

  // dir 1: hangs down from baseY. dir -1: billows up from baseY.
  const cloud = (cx: number, baseY: number, width: number, rMax: number, dir: 1 | -1) => {
    const k = 4 + Math.floor(rand() * 4);
    for (let j = 0; j < k; j++) {
      const t = (j + 0.5) / k;
      const r = rMax * (0.35 + 0.65 * Math.sin(Math.PI * t)) * (0.6 + rand() * 0.6);
      puffs.push({
        x: cx + (t - 0.5) * width + (rand() - 0.5) * 40 * scale,
        y: baseY + dir * r * (0.2 + rand() * 0.25),
        r2: r * r,
      });
    }
    // Detached fragments just past the rim, so each cloud sheds a few broken bits.
    const bits = 3 + Math.floor(rand() * 4);
    for (let b = 0; b < bits; b++) {
      const r = (30 + rand() * 40) * scale;
      puffs.push({
        x: cx + (rand() - 0.5) * width * 1.1,
        y: baseY + dir * rMax * (1.05 + rand() * 0.5),
        r2: r * r,
      });
    }
  };

  const perBand = Math.max(3, Math.round(period / (560 * SKY_SCALE * 1.8))); // spaced so neighbours only sometimes touch
  const slot = period / perBand;
  for (let i = 0; i < perBand; i++) {
    cloud((i + 0.1 + rand() * 0.8) * slot, (-20 + rand() * 120) * SKY_SCALE * 2, (360 + rand() * 340) * scale, (185 + rand() * 100) * scale, 1);
  }
  // A few small wisps lower down; the clearing hides the ones near the copy.
  for (let i = 0; i < Math.max(2, Math.round(period / 700)); i++) {
    cloud(rand() * period, h * (0.2 + rand() * 0.45), (120 + rand() * 120) * scale, (50 + rand() * 40) * scale, 1);
  }
  return { puffs, period };
}

/** Below 1 means inside the clearing. The edge is warped by static noise so it reads as a cloud. */
function clearingEdge(px: number, py: number, c: Clearing) {
  const r = Math.hypot((px - c.cx) / c.rx, (py - c.cy) / c.ry);
  return r + (noise(px / 150, py / 150, SEED + 21) - 0.5) * CLEAR_WARP;
}

function checker(ctx: CanvasRenderingContext2D, a: string, b: string, size: number) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = size * 2;
  const t = tile.getContext("2d");
  if (!t) return a;
  t.fillStyle = a;
  t.fillRect(0, 0, size * 2, size * 2);
  t.fillStyle = b;
  t.fillRect(0, 0, size, size);
  t.fillRect(size, size, size, size);
  return ctx.createPattern(tile, "repeat") ?? a;
}

export default function HeroSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const born = performance.now();

    let w = 0;
    let h = 0; // hero height
    let H = 0; // canvas height: hero plus the bleed
    let dpr = 1;
    let cell = CELL;
    let clear: Clearing | null = null;
    let center = { x: 0, y: 0 };
    // scroll scene geometry, section-relative css px
    let titleC = { x: 0, y: 0 };
    let slot: { x: number; y: number; size: number } | null = null;
    let bigSize = 220; // edge of the square while it sits mid-screen
    let lastP = -1;
    let puffs: Puff[] = [];
    let period = 1;
    let fills: (string | CanvasPattern)[] = [];
    let greenFills: (string | CanvasPattern)[] = []; // the same four tones in grass greens, for the square
    let visible = true;
    let raf = 0;
    let lastDraw = -Infinity;

    // Reveal on every load of the page. On a first visit the boot script in
    // intro-config.ts holds it until the display font is ready, so the sky and
    // the headline start together.
    let revealFrom: number | null = reduced
      ? null
      : root.dataset.intro === "run"
        ? (window.__introStart ?? born)
        : born;
    let waitingForIntro = !reduced && root.dataset.intro === "armed";
    const onIntroRun = () => {
      waitingForIntro = false;
      revealFrom = window.__introStart ?? performance.now();
      kick();
    };
    if (waitingForIntro) root.addEventListener("intro:run", onIntroRun, { once: true });

    const readPalette = () => {
      const s = getComputedStyle(canvas);
      const deep = s.getPropertyValue("--sky-deep").trim();
      const light = s.getPropertyValue("--sky-mid").trim();
      const pale = s.getPropertyValue("--sky-pale").trim();
      const px = Math.max(1, Math.round(CHECK * dpr));
      // index = tone - 1 (tone 0 is the page itself)
      fills = [checker(ctx, pale, light, px), light, checker(ctx, light, deep, px), deep];
      const g = (i: number, fallback: string) => s.getPropertyValue(`--grass-${i}`).trim() || fallback;
      greenFills = [checker(ctx, g(4, "#B9D84F"), g(3, "#8DB83A"), px), g(3, "#8DB83A"), checker(ctx, g(3, "#8DB83A"), g(2, "#619530"), px), g(2, "#619530")];
    };

    const measure = () => {
      w = section.clientWidth;
      h = section.clientHeight;
      H = h + BLEED;
      cell = w < 640 ? CELL_PHONE : CELL;
      canvas.style.height = `${H}px`; // overrides the 100% in globals.css; the canvas hangs past the hero
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(H * dpr);
      const copy = section.querySelector<HTMLElement>("[data-sky-clear]");
      const sr = section.getBoundingClientRect();
      if (copy) {
        const r = copy.getBoundingClientRect();
        clear = {
          cx: r.left - sr.left + r.width / 2,
          cy: r.top - sr.top + r.height / 2,
          rx: r.width / 2 + CLEAR_PAD_X,
          ry: r.height / 2 + CLEAR_PAD_Y,
        };
        center = { x: clear.cx, y: clear.cy };
      } else {
        clear = null;
        center = { x: w / 2, y: h / 2 };
      }
      ({ puffs, period } = buildSky(w, h));
      const rel = (el: Element | null) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height / 2, w: r.width, h: r.height, top: r.top - sr.top };
      };
      const t = rel(section.querySelector("[data-hero-title]"));
      const sl = rel(section.querySelector("[data-hero-slot]"));
      const le = rel(section.querySelector("[data-hero-lede]"));
      titleC = t ? { x: t.x, y: t.y } : { x: w / 2, y: h * 0.4 };
      slot = sl ? { x: sl.x, y: sl.y, size: Math.max(24, Math.min(sl.w, sl.h)) } : null;
      bigSize = le && t ? Math.min(260, Math.max(120, 2 * (le.top - t.y - 14))) : 220;
      readPalette();
    };

    /**
     * Cloud density at (sx, y), in drifting space: a soft union of the puffs
     * (each fades linearly from its center to its rim), so overlapping puffs
     * merge without blowing out to solid deep. Noise only breaks up the cloud,
     * never adds specks to clear sky.
     */
    const field = (sx: number, y: number) => {
      let clearSky = 1;
      for (const p of puffs) {
        let dx = sx - p.x;
        dx -= Math.round(dx / period) * period; // nearest wrapped copy
        const q = ((dx / STRETCH) ** 2 + (y - p.y) ** 2) / p.r2;
        if (q < 1) clearSky *= Math.sqrt(q);
      }
      const f = 1 - clearSky;
      if (f <= 0) return 0;
      const tex = 0.65 * noise(sx / (90 * SKY_SCALE), y / (60 * SKY_SCALE), SEED + 3) + 0.35 * noise(sx / (40 * SKY_SCALE), y / (28 * SKY_SCALE), SEED + 4) - 0.5;
      // Erosion is wide and flat (horizontal strips, like the reference) and fades out toward the core.
      const n = noise(sx / (66 * SKY_SCALE), y / (22 * SKY_SCALE), SEED + 9);
      const hole = n > 0.68 ? 1 : 0; // sparse, crisp holes: a cell is either eaten or untouched
      const erode = hole * EROSION * (1 - Math.min(1, f) * 0.7); // dense cores mostly survive
      return f + tex * TEXTURE * Math.min(1, f * 3) - erode;
    };

    const readP = () => {
      if (reduced) return 0;
      const v = parseFloat(section.style.getPropertyValue("--p"));
      return Number.isFinite(v) ? v : 0;
    };

    /** The square's own dense cloud texture, anchored to its centre so it travels with it. */
    const cubeTone = (u: number, v: number, t: number) => {
      const a = noise(u / (cell * 2.4) + 40, v / (cell * 2.4) + 40 + t * 0.12, SEED + 31);
      const b = noise(u / (cell * 5.5) + 80, v / (cell * 5.5) + 80, SEED + 32);
      if (hash(Math.floor(u / cell), Math.floor(v / cell), SEED + 33) > 0.9) return 0.05; // white pockets
      return 0.18 + (0.62 * a + 0.38 * b) * 0.95;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (waitingForIntro) return;
      const shift = reduced ? 0 : ((now - born) / 1000) * (w / DRIFT_SECONDS);
      let t = 1;
      if (revealFrom !== null) {
        t = Math.max(0, (now - revealFrom) / REVEAL_MS);
        if (t >= 1) {
          t = 1;
          revealFrom = null;
        }
      }
      const maxD = Math.hypot(w / 2, h / 2);

      // Scroll scene: where the shrinking square is, and how far the sky has contracted.
      const p = readP();
      let scene: { cx: number; cy: number; r: number; band: number; zoom: number; wIn: number; clearScale: number; green: number; clean: number } | null = null;
      if (p > 0.001) {
        const k = ease(clamp01((p - GATHER_FROM) / GATHER_SPAN));
        const f = ease(clamp01((p - FLY_FROM) / FLY_SPAN));
        const r1 = bigSize / 2;
        const rBig = Math.hypot(w, h);
        let r = r1 * Math.pow(rBig / r1, 1 - k);
        let cx0 = titleC.x;
        let cy0 = titleC.y;
        if (slot && f > 0) {
          r += (slot.size / 2 - r) * f;
          cx0 += (slot.x - cx0) * f;
          cy0 += (slot.y - cy0) * f;
        }
        scene = {
          cx: cx0,
          cy: cy0,
          r,
          band: cell * (8 + 12 * (1 - k)),
          zoom: 1 + 0.5 * k,
          wIn: Math.pow(ease(clamp01((0.2 * rBig - r) / (0.2 * rBig - r1))), 1.6), // the dense square texture only takes over once the square is small; before that it is still real clouds
          clearScale: Math.max(0, 1 - 1.5 * k),
          green: ease(clamp01((p - GREEN_FROM) / GREEN_SPAN)),
          clean: ease(clamp01((f - 0.35) / 0.5)), // by the time it lands, no cloud is left around the square
        };
      }
      // share the square with the grass layer (it dissolves with the same rule)
      if (scene) {
        const c = heroCube;
        const bias = scene.clean * 2;
        if (!c.active || c.x !== scene.cx || c.y !== scene.cy || c.r !== scene.r || c.band !== scene.band || c.bias !== bias) {
          c.active = true;
          c.x = scene.cx;
          c.y = scene.cy;
          c.r = scene.r;
          c.band = scene.band;
          c.bias = bias;
          c.rev++;
        }
      } else if (heroCube.active) {
        heroCube.active = false;
        heroCube.rev++;
      }
      const scaledClear: Clearing | null =
        clear && scene && scene.clearScale < 1
          ? { cx: clear.cx, cy: clear.cy, rx: clear.rx * scene.clearScale, ry: clear.ry * scene.clearScale }
          : clear;

      for (let y = 0; y < H; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const cx = x + cell / 2;
          const cy = y + cell / 2;
          let cubeMode = false;
          let thin = 0; // outside the square the clouds thin out (fewer, paler cells), they are not sprinkled with holes
          if (scene) {
            const dInf = Math.max(Math.abs(cx - scene.cx), Math.abs(cy - scene.cy));
            if (dInf > scene.r) {
              const away = (dInf - scene.r) / scene.band;
              thin = away * 1.3 + (noise(cx / 90, cy / 90, SEED + 41) - 0.5) * 0.5 * Math.min(1, away) + scene.clean * 2;
              if (thin >= 1.6) continue;
            } else if (scene.wIn > 0) {
              cubeMode = true;
            }
          }
          let lift = 0;
          if (scaledClear && !cubeMode && !(scene && scene.clearScale <= 0.02)) {
            const e = clearingEdge(cx, cy, scaledClear);
            if (e < 1) continue;
            lift = LIFT * Math.max(0, 1 - (e - 1) / LIFT_BAND);
          }
          let fog = 0;
          if (t < 1) {
            // 0 at the middle, 1 at the far corners; a little per-cell jitter keeps the front ragged
            const d = Math.min(1, Math.hypot(cx - center.x, cy - center.y) / maxD) * 0.9 + hash(x, y, SEED + 5) * 0.1;
            const lead = d * REVEAL_SPREAD; // the middle starts at once, the corners last
            const local = Math.min(1, Math.max(0, (t - lead) / (1 - REVEAL_SPREAD)));
            const eased = local * local * (3 - 2 * local); // ease-in-out: soft start, steady build, gentle settle
            fog = REVEAL_FOG * (1 - eased);
          }
          // Ragged fade toward the bottom edge (the top bleeds under the nav, so it stays solid).
          const edgeJitter = (noise(cx / 60, cy / 40, SEED + 13) - 0.5) * 0.7;
          const keep = Math.min(1, Math.max(0, (H - cy) / TAPER_PX + edgeJitter));
          let sx = cx + shift;
          let sy = cy;
          if (scene) {
            sx = scene.cx + (cx - scene.cx) * scene.zoom + shift; // the sky seems to pull in toward the middle
            sy = scene.cy + (cy - scene.cy) * scene.zoom;
          }
          let v = field(sx, sy) - lift - fog - (1 - keep) * 1.3 - thin;
          if (cubeMode && scene) {
            v = v * (1 - scene.wIn) + cubeTone(cx - scene.cx, cy - scene.cy, (now - born) / 1000) * scene.wIn;
          }
          let tone = 0;
          for (const th of THRESHOLDS) if (v >= th) tone++;
          if (tone === 0) continue; // white is the page background
          let fill = fills[tone - 1];
          if (cubeMode && scene && scene.green > 0) {
            // the square turns to grass cell by cell (cells keyed to the square, so they travel with it)
            const gu = Math.floor((cx - scene.cx) / cell);
            const gv = Math.floor((cy - scene.cy) / cell);
            if (hash(gu, gv, SEED + 51) < scene.green) fill = greenFills[tone - 1];
          }
          ctx.fillStyle = fill;
          ctx.fillRect(
            Math.round(x * dpr),
            Math.round(y * dpr),
            Math.ceil(Math.min(cell, w - x) * dpr),
            Math.ceil(Math.min(cell, H - y) * dpr),
          );
        }
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const animating = !reduced || revealFrom !== null || waitingForIntro;
      const fps = revealFrom !== null ? REVEAL_FPS : FPS;
      const p = readP();
      const scrolling = Math.abs(p - lastP) > 0.0004; // follow the scroll frame by frame
      if (scrolling || now - lastDraw >= 1000 / fps - 1) {
        lastDraw = now;
        lastP = p;
        draw(now);
      }
      if (animating) raf = requestAnimationFrame(loop);
    };

    function kick() {
      if (!raf) raf = requestAnimationFrame(loop);
    }

    const redrawNow = () => {
      lastDraw = -Infinity;
      if (reduced && !raf) draw(performance.now());
      kick();
    };

    measure();
    redrawNow();

    const resize = new ResizeObserver(() => {
      measure();
      redrawNow();
    });
    resize.observe(section);
    // The copy can reflow once the display font lands; keep the clearing on it.
    const copyEl = section.querySelector("[data-sky-clear]");
    if (copyEl) resize.observe(copyEl);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(section);

    // next-themes flips a class on <html>; repaint with the new palette.
    const theme = new MutationObserver(() => {
      readPalette();
      redrawNow();
    });
    theme.observe(root, { attributes: true, attributeFilter: ["class"] });

    const onVisibility = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("intro:run", onIntroRun);
    };
  }, []);

  return <canvas ref={ref} className="hero-sky" aria-hidden="true" />;
}
