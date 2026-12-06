"use client";

import { useEffect, useRef } from "react";
import { drawPerched, type Seat } from "./pixel-kids";

/*
 * The kids on the second headline.
 *
 * When the pinned hero scene (hero-scene.tsx) lands on "Design [square] Engineer who builds AI
 * products", the running kids have sunk away with the grass and reappear up here: three sit on
 * top of letters with their legs dangling, the two kite flyers stand on the green square with
 * their kites up. This is one low-resolution canvas over the whole stage (same pixel size as the
 * grass), so it reads as the same world. Seats come from measuring the headline's words and the
 * slot the square lands in, so they follow the layout on any screen. Everything is derived from
 * --p on the section (like hero-sky.tsx): scrolling back up takes them away again. Not drawn
 * under reduced motion (the second headline is not shown there either).
 */

const SHOW_FROM = 0.8; // the square has just landed (hero-sky.tsx FLY_FROM + FLY_SPAN)
const SHOW_SPAN = 0.2; // they come in over the last fifth of the scroll, one after another
const FPS = 20;

export default function HeroPerch() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cell = 4;
    let cols = 0;
    let rows = 0;
    let img: ImageData | null = null;
    let buf: Uint32Array | null = null;
    let seats: Seat[] = [];
    let visible = true;
    let raf = 0;
    let lastDraw = -Infinity;
    let wasShown = false;

    const measure = () => {
      const w = section.clientWidth;
      const h = section.clientHeight;
      cell = w < 640 ? 3 : 4;
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      canvas.width = cols;
      canvas.height = rows;
      img = ctx.createImageData(cols, rows);
      buf = new Uint32Array(img.data.buffer);

      const sr = section.getBoundingClientRect();
      const rel = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - sr.left, t: r.top - sr.top, w: r.width, h: r.height };
      };
      const slotEl = section.querySelector("[data-hero-slot]");
      const words = Array.from(section.querySelectorAll(".hero-after .intro-word")).map(rel);
      seats = [];
      if (!slotEl || words.length < 5) return;
      const slot = rel(slotEl);
      // The slot is one cap-height tall and sits on the baseline, so its top is the cap line of the
      // first line of the headline. Other words are offset from "Design" by their own line.
      const capTop = (i: number) => slot.t + (words[i].t - words[0].t);
      const sx = slot.l + slot.w / 2;
      const squareTop = slot.t + slot.h / 2 - Math.max(24, Math.min(slot.w, slot.h)) / 2;
      // Lowercase letters top out lower than the capitals the slot is measured against.
      const xDrop = slot.h * 0.28;
      const sitAt = (i: number, frac: number, kid: number, face: 1 | -1, lower = false): Seat => ({
        kid,
        x: (words[i].l + words[i].w * frac) / cell,
        y: (capTop(i) + (lower ? xDrop : 0)) / cell,
        face,
        kind: "sit",
      });
      // Everyone looks at the square, where the friends are flying kites: the glasses kid on the D faces
      // right, the other two sit together on "Engineer" and face left. The flyers stand well apart on the
      // square and face their kites (up-left, the way the wind blows).
      seats = [
        sitAt(0, 0.085, 4, 1), // the glasses kid on the D of Design
        sitAt(1, 0.07, 3, -1), // the curly one on the E of Engineer
        sitAt(1, 0.3, 1, -1, true), // the ponytail girl on the "g" next to him
        { kid: 0, x: sx / cell - 6, y: squareTop / cell, face: -1, kind: "kite" },
        { kid: 2, x: sx / cell + 6, y: squareTop / cell, face: -1, kind: "kite" },
      ];
    };

    const readP = () => {
      const v = parseFloat(section.style.getPropertyValue("--p"));
      return Number.isFinite(v) ? v : 0;
    };

    const draw = (now: number) => {
      if (!img || !buf) return;
      const show = Math.min(1, Math.max(0, (readP() - SHOW_FROM) / SHOW_SPAN));
      if (show <= 0 && !wasShown) return; // nothing up there, nothing to clear
      wasShown = show > 0;
      buf.fill(0);
      drawPerched({
        t: now / 1000,
        cols,
        rows,
        show,
        seats,
        put: (x, y, word) => {
          const X = Math.round(x);
          const Y = Math.round(y);
          if (X >= 0 && X < cols && Y >= 0 && Y < rows && buf) buf[Y * cols + X] = word;
        },
      });
      ctx.putImageData(img, 0, 0);
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastDraw >= 1000 / FPS - 1) {
        lastDraw = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    measure();
    kick();

    const resize = new ResizeObserver(() => {
      measure();
      lastDraw = -Infinity;
      kick();
    });
    resize.observe(section);
    const copyEl = section.querySelector("[data-sky-clear]");
    if (copyEl) resize.observe(copyEl);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(section);

    const onVisibility = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="hero-perch" aria-hidden="true" />;
}
