"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays a reveal once, the first time the element scrolls into view: it sets `data-in` and the CSS (the
 * FEATURED WORKS block of globals.css) does the rest. Server markup always carries `data-reveal`, which is the
 * hidden state; with reduced motion or without script the content simply shows.
 * Uses an IntersectionObserver, not a scroll listener.
 */
export default function Reveal({
  as = "div",
  amount = 0.2,
  children,
  ...rest
}: {
  as?: "div" | "li" | "h2" | "section";
  /** Share of the element that must be on screen before it plays. */
  amount?: number;
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-label"?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.in = "";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);

  return (
    <Tag ref={ref} data-reveal="" {...rest}>
      {children}
    </Tag>
  );
}

/** A title split into letters (kept together by word) so each letter can rise in, one after another. */
export function Letters({ text }: { text: string }) {
  let i = 0;
  return (
    <>
      {text.split(" ").map((word, w) => (
        <span key={w} className="kw-word" aria-hidden="true">
          {word.split("").map((ch) => (
            <span key={i} className="kw-ch" style={{ "--i": i++ } as React.CSSProperties}>
              {ch}
            </span>
          ))}
          {" "}
        </span>
      ))}
    </>
  );
}
