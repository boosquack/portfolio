"use client";

import { useEffect, useRef } from "react";
import { drawPerched, type Seat } from "../pixel-kids";
import "./headline-perch.css";

/*
 * The hero's kids on the Work headline: three sit on top of letters with their legs dangling, the two
 * flyers stand further along with their kites up. One low-resolution canvas over the intro block, seats
 * measured from the real glyphs so they follow the layout. They dissolve in as the headline scrolls up
 * into view. Not drawn under reduced motion.
 */

const FPS = 20;
/** Where each kid goes, as a fraction along the first line of the headline, so any wording works. */
const SPOTS: { kid: number; at: number; face: 1 | -1; kind: Seat["kind"] }[] = [
  { kid: 4, at: 0, face: 1, kind: "sit" }, // the glasses kid on the first letter
  { kid: 3, at: 0.3, face: 1, kind: "sit" }, // the curly one
  { kid: 1, at: 0.36, face: -1, kind: "sit" }, // the ponytail girl beside him
  { kid: 0, at: 0.84, face: -1, kind: "kite" },
  { kid: 2, at: 0.96, face: -1, kind: "kite" },
];

export default function HeadlinePerch() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const block = canvas?.parentElement;
    const title = block?.querySelector("h2");
    const ctx = canvas?.getContext("2d");
    const ruler = document.createElement("canvas").getContext("2d");
    if (!canvas || !block || !title || !ctx || !ruler) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cell = 4;
    let cols = 0;
    let rows = 0;
    let img: ImageData | null = null;
    let buf: Uint32Array | null = null;
    let seats: Seat[] = [];
    let visible = false;
    let raf = 0;
    let lastDraw = -Infinity;

    const measure = () => {
      const w = block.offsetWidth;
      const h = block.offsetHeight;
      seats = [];
      if (!w || !h) return;
      cell = w < 560 ? 2 : 2.5; // small enough to sit among the letters
      cols = Math.floor(w / cell);
      rows = Math.ceil(h / cell);
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * cell}px`;
      canvas.style.height = `${rows * cell}px`;
      img = ctx.createImageData(cols, rows);
      buf = new Uint32Array(img.data.buffer);

      // every character of the headline with its box, across the <em>
      const chars: { c: string; el: Element; r: DOMRect }[] = [];
      const walk = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        const text = node.textContent ?? "";
        for (let i = 0; i < text.length; i++) {
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          chars.push({ c: text[i], el: node.parentElement ?? title, r: range.getBoundingClientRect() });
        }
      }
      if (!chars.length) return;
      // kids only sit on the first line, so their legs never hang over another one
      const firstTop = chars[0].r.top;
      const lineEnd = chars.findLastIndex((ch) => Math.abs(ch.r.top - firstTop) < 4 && ch.c.trim());
      const origin = block.getBoundingClientRect();

      seats = SPOTS.map((s) => {
        let i = Math.round(s.at * Math.max(0, lineEnd));
        while (i > 0 && !chars[i].c.trim()) i--;
        const { c, el, r } = chars[i];
        const style = getComputedStyle(el);
        ruler.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const m = ruler.measureText(c);
        // the top of this very glyph: baseline minus how far the letter rises above it
        const top = r.top + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent;
        return { kid: s.kid, x: (r.left + r.width / 2 - origin.left) / cell, y: (top - origin.top) / cell, face: s.face, kind: s.kind };
      });
    };

    // 0 while the headline is still low in the window, 1 once it has risen a third of the way up
    const readShow = () => {
      const top = title.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, (window.innerHeight * 0.95 - top) / (window.innerHeight * 0.3)));
    };

    const draw = (now: number) => {
      if (!img || !buf) return;
      buf.fill(0);
      drawPerched({
        t: now / 1000,
        cols,
        rows,
        show: readShow(),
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

    const refresh = () => {
      measure();
      lastDraw = -Infinity;
      kick();
    };
    const resize = new ResizeObserver(refresh);
    resize.observe(block);
    void document.fonts.ready.then(refresh); // glyph positions move when the web font swaps in

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) refresh();
    });
    io.observe(block);

    const onVisibility = () => !document.hidden && kick();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="hp-canvas" aria-hidden="true" />;
}
