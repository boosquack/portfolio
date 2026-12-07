"use client";

import { dmMono } from "@/components/section/section-fonts";
import { motion, useMotionValue } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Site-wide custom cursor, copied from kushbothra.com at the owner's request: a dot with a small "You" tag
 * (a speech-bubble corner, DM Mono caps) beside it. Over anything marked data-cursor the dot grows into an 80px circle
 * carrying that label ("view", "open", "close"). It is drawn white with mix-blend-mode: difference, so it reads black
 * on the light page and white on dark parts. The circular shapes are a deliberate, documented exception to the
 * sharp `--radius: 0` system, like avatar.tsx.
 *
 * Mounted once in `layout.tsx` alongside `<HighlighterCanvas />`; this is the only other fixed, full-viewport
 * overlay in the app (z-index 10000, one above the highlighter's 9999). Hidden until the first mouse move and
 * on touch screens; no springs, so it never lags behind the pointer.
 */
export default function CursorFollow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [enabled, setEnabled] = useState(false);
  const [shown, setShown] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("cursor-none-active");

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
    };
    const handleOver = (e: Event) => {
      const el = (e.target as HTMLElement).closest("[data-cursor]");
      if (el) setLabel(el.getAttribute("data-cursor"));
    };
    const handleOut = (e: Event) => {
      const related = (e as MouseEvent).relatedTarget as HTMLElement | null;
      if (!related?.closest("[data-cursor]")) setLabel(null);
    };
    const handleLeave = () => setShown(false);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.classList.remove("cursor-none-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className={`cursor-root ${dmMono.className}`}
      style={{ x, y }}
      data-shown={shown ? "" : undefined}
      aria-hidden="true"
    >
      <div className="kc" data-variant={label ? "see" : "default"}>
        <span className="kc-base" />
        {label ? (
          <span className="kc-see">{label}</span>
        ) : (
          <span className="kc-tag">
            <span>You</span>
          </span>
        )}
      </div>
    </motion.div>
  );
}
