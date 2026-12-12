"use client";

import { Instrument_Serif } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./neu-intro.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", preload: false });

const at = (file: string) => `/experiments/intro/${file}.jpg`;

/** Where each picture lands: centre x / y and width, all in % of the stage. */
const PIECES = [
  { src: at("table"), ratio: "3 / 2", x: 37.5, y: 15, w: 11, narrow: [25, 10] },
  { src: at("dungaw-a"), ratio: "3 / 2", x: 82, y: 15.5, w: 12, narrow: [68, 11] },
  { src: at("personality"), ratio: "3 / 4", x: 21.5, y: 41, w: 7.4, tilt: -9, narrow: [13, 26] },
  { src: at("night"), ratio: "4 / 3", x: 83.5, y: 54, w: 10.4, narrow: [85, 24] },
  { src: at("busiest"), ratio: "3 / 4", x: 10, y: 69, w: 7, narrow: [13, 65] },
  { src: at("words"), ratio: "3 / 4", x: 29.5, y: 84, w: 8, narrow: [22, 87] },
  { src: at("ascii"), ratio: "1 / 1", x: 68.5, y: 85, w: 8, narrow: [78, 86] },
];
/** The big one under the headline keeps changing. */
const REEL = ["table", "prompts", "dungaw-b", "buddy"].map(at);
const HERO = { ratio: "16 / 9", x: 50, y: 74, w: 20, tilt: 0, narrow: [52, 69] };

// timeline, in ms
const LINE = 600; // tiny pictures appear in a row
const SCATTER = 2900; // they fly to their places
const PLACED = 3900;
const WORDS = 4000; // headline sharpens
const OUT = 11400;
const LOOP = 12000;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const inOut = (p: number) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);

/**
 * A studio-style intro: a counter, a turning row of thumbnails, a scatter, then the headline.
 * The motion follows neuperception.com; the words are mine and the pictures come from the other playground pieces. Loops while on screen.
 */
export default function NeuIntro() {
  const stage = useRef<HTMLDivElement>(null);
  const pieces = useRef<(HTMLDivElement | null)[]>([]);
  const count = useRef<HTMLSpanElement>(null);
  const [reel, setReel] = useState(0);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const all = [...PIECES, HERO];

    const paint = (t: number) => {
      const line = clamp((t - LINE) / (SCATTER - LINE));
      const fly = inOut(clamp((t - SCATTER) / (PLACED - SCATTER)));
      const narrow = el.clientWidth < 600;
      all.forEach((p, i) => {
        const node = pieces.current[i];
        if (!node) return;
        // the row: a ring seen edge on, widening as it turns
        const angle = (i / all.length) * Math.PI * 2 + (Math.min(t, SCATTER) / 1000) * 2.4;
        const x = 50 + Math.sin(angle) * (4 + 21 * line);
        const size = 0.18 + 0.4 * line;
        const [px, py] = narrow ? p.narrow : [p.x, p.y];
        node.style.left = `${x + (px - x) * fly}%`;
        node.style.top = `${50 + (py - 50) * fly}%`;
        node.style.transform = `translate(-50%, -50%) rotate(${(p.tilt ?? 0) * fly}deg) scale(${size + (1 - size) * fly})`;
        node.style.zIndex = fly > 0.5 ? "1" : String(Math.round(10 + Math.cos(angle) * 9));
        node.style.opacity = t < LINE ? "0" : "1";
      });
      if (count.current) count.current.textContent = String(Math.round(line * 100)).padStart(3, "0");
      el.dataset.phase = t < LINE ? "blank" : t < SCATTER ? "count" : t < WORDS ? "scatter" : t < OUT ? "words" : "out";
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(WORDS + 1);
      return;
    }

    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = (now - start) % LOOP;
      paint(t);
      setReel(t < 5200 ? 0 : Math.floor((t - 5200) / 750) % REEL.length);
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(frame);
        start = 0; // play from the top each time it comes back
        if (e.isIntersecting) frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    paint(0);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ni" ref={stage} data-phase="blank">
      {PIECES.map((p, i) => (
        <div key={p.src} className="ni-piece" ref={(n) => void (pieces.current[i] = n)} style={{ width: `calc(${p.w}% * var(--ni-k, 1))`, aspectRatio: p.ratio }} aria-hidden="true">
          <Image src={p.src} alt="" fill sizes="160px" />
        </div>
      ))}
      <div className="ni-piece" ref={(n) => void (pieces.current[PIECES.length] = n)} style={{ width: `calc(${HERO.w}% * var(--ni-k, 1))`, aspectRatio: HERO.ratio }} aria-hidden="true">
        {REEL.map((src, i) => (
          <Image key={src} src={src} alt="" fill sizes="240px" style={{ opacity: i === reel ? 1 : 0 }} />
        ))}
      </div>

      <div className="ni-words">
        <p className={`ni-title ${serif.className}`}>
          <em>I</em> start with the people,
          <br />
          <em>then</em> <em>I</em> build.
        </p>
        <p className="ni-sub">Product, data and AI. From General Santos.</p>
      </div>
      <p className="ni-side ni-left">© 2026 Joshua Alvarez</p>
      <p className="ni-side ni-right">Product engineer</p>
      <p className="ni-count" aria-hidden="true">
        Joshua Alvarez <i /> <span ref={count}>000</span>
      </p>
      <p className="ni-credit">Motion after Neu Perception</p>
    </div>
  );
}
