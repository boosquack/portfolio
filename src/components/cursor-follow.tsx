"use client";

import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import "./cursor-follow.css";

const DOT = 14;
const PAD = 16; // label padding on each side of the pill

/**
 * Site-wide custom cursor, after ameliazhang.vercel.app at the owner's request: a small see-through dot that
 * stretches into a paper-white pill over anything marked data-cursor, carrying that label ("View Project").
 *
 * Mounted once in `layout.tsx`, above everything (z-index 10000). Hidden until the first mouse move and
 * on touch screens; no springs, so it never lags behind the pointer.
 */
export default function CursorFollow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const text = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [shown, setShown] = useState(false);
  const [big, setBig] = useState(false);
  const [label, setLabel] = useState("");
  const [width, setWidth] = useState(DOT);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    // the last label stays in place while the pill closes, so it fades instead of vanishing
    const read = (target: Element | null) => {
      const name = target?.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (name) setLabel(name);
      setBig(Boolean(name));
    };
    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
      // only now that ours is on screen is the system cursor hidden
      document.documentElement.classList.add("cursor-none-active");
    };
    const handleOver = (e: Event) => {
      const target = e.target as Element;
      // an iframe keeps its own pointer events: step aside instead of freezing at its edge
      if (target.tagName === "IFRAME") setShown(false);
      else read(target);
    };
    // scrolling moves the page under a still pointer
    const handleScroll = () => read(document.elementFromPoint(x.get(), y.get()));
    const handleLeave = () => setShown(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseover", handleOver);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.classList.remove("cursor-none-active");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseover", handleOver);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, x, y]);

  useEffect(() => {
    const w = text.current?.offsetWidth;
    if (w) setWidth(w + PAD * 2);
  }, [label, enabled]);

  if (!enabled) return null;

  return (
    <motion.div className="cursor-root" style={{ x, y }} data-shown={shown ? "" : undefined} aria-hidden="true">
      <div className="pc" data-variant={big ? "see" : "default"} style={big ? { width } : undefined}>
        <span ref={text} className="pc-label">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
