"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

/*
 * The home hero as a pinned scene (the landing transition follows andreas.vision).
 *
 * The runway is 1.8 screens tall and the stage inside it is sticky, so the hero
 * stays put for 0.8 screens of scrolling while this component turns the scroll
 * position into a few CSS variables on the stage. Nothing here touches React
 * state, and there is no scroll listener of our own (Motion's useScroll does the
 * watching):
 *
 *   --p     0 to 1 over the pinned stretch; hero-sky.tsx reads it every frame to
 *           pull the clouds into one square and fly it into the headline slot
 *   --out   0 to 1 over the first 30%; the first headline's words rise away,
 *           one after another (CSS in globals.css)
 *   data-swapped   set from 58% on; the second headline types itself in with
 *                  the same word animation as the first-visit intro
 *
 * It is all derived from the scroll position, so scrolling back up undoes it.
 * Under reduced motion the runway collapses to one static screen (CSS) and
 * none of this runs.
 */
const OUT_END = 0.3;
const SWAP_AT = 0.58;

export default function HeroScene({ children }: { children: ReactNode }) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: runwayRef, offset: ["start start", "end end"] });

  const apply = (value: number) => {
    const stage = stageRef.current;
    if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const p = Math.min(1, Math.max(0, value));
    stage.style.setProperty("--p", p.toFixed(4));
    stage.style.setProperty("--out", Math.min(1, p / OUT_END).toFixed(3));
    stage.toggleAttribute("data-swapped", p >= SWAP_AT);
  };

  useMotionValueEvent(scrollYProgress, "change", apply);

  // A reload mid-scroll should land in the matching state, not at the start.
  useEffect(() => {
    apply(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={runwayRef} className="hero-runway">
      <section id="hero" ref={stageRef} className="hero-sky-section">
        {children}
      </section>
    </div>
  );
}
