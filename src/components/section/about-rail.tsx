"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState, type KeyboardEvent } from "react";
import { ABOUT_PHOTOS } from "@/data/about-page";

const HOLD_MS = 4000;
/** Where the front photo and the ones waiting behind it sit: shift (share of the frame), scale, opacity. */
const SLOTS = [
  { x: 0, s: 1, o: 1 },
  { x: 52, s: 0.8, o: 1 },
  { x: 94, s: 0.64, o: 0.6 },
  { x: 127, s: 0.512, o: 0 },
];

/**
 * A stack of photos that steps forward: the front one slides out to the left and the next grows into its place.
 * Advances every 4s, pauses on hover and focus, click or arrow keys step it. No auto-advance under reduced motion.
 */
export default function AboutRail() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = ABOUT_PHOTOS.length;
  const step = (by: number) => setActive((a) => (a + by + n) % n);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), HOLD_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, n]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  };

  return (
    <figure
      className="ap-rail"
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos"
      tabIndex={0}
      onKeyDown={onKey}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ap-stage" onClick={() => step(1)} data-cursor="Next">
        {ABOUT_PHOTOS.map((p, i) => {
          const d = (i - active + n) % n;
          const leaving = d === n - 1;
          const slot = SLOTS[Math.min(d, SLOTS.length - 1)];
          return (
            <img
              key={p.src}
              src={p.src}
              alt={d === 0 ? p.caption : ""}
              aria-hidden={d !== 0}
              draggable={false}
              className="ap-shot"
              style={{
                zIndex: leaving ? n + 1 : n - d,
                objectFit: p.tone ? "contain" : undefined,
                objectPosition: p.position,
                background: p.tone,
                transform: leaving ? "translateX(-100%)" : `translateX(${slot.x}%) scale(${slot.s})`,
                opacity: leaving ? 0 : slot.o,
              }}
            />
          );
        })}
      </div>
      <figcaption>{ABOUT_PHOTOS[active].caption}</figcaption>
    </figure>
  );
}
