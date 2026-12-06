"use client";

import { useEffect, useRef } from "react";

export type RailSection = { anchor: string; label: string };

const LABEL_ROOM_PX = 15; // a bar needs this much height before its label fits beside it

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Left scroll guide (mechanism follows andreas.vision): one thin bar per
 * section, as tall as that section is long, filling as you read through it.
 * The current label is dark. With room, every label shows; when sections are too
 * short to fit labels, they show on hover and fade while you scroll.
 *
 * Progress is written straight to CSS variables from a rAF-batched scroll
 * handler on the sheet's own scroller, so React never re-renders while scrolling.
 */
export default function CaseRail({
  sections,
  scrollerRef,
}: {
  sections: RailSection[];
  scrollerRef: React.RefObject<HTMLElement | null>;
}) {
  const navRef = useRef<HTMLElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const nav = navRef.current;
    if (!scroller || !nav) return;

    let tops: number[] = [];
    let lens: number[] = [];
    let raf = 0;
    let idle = 0;

    // offsetTop ignores transforms, so this is right even while the sheet is still scaling in.
    const measure = () => {
      const total = scroller.scrollHeight;
      tops = sections.map((s) => document.getElementById(s.anchor)?.offsetTop ?? 0);
      tops[0] = 0;
      lens = tops.map((t, i) => Math.max(1, (tops[i + 1] ?? total) - t));
      links.current.forEach((a, i) => {
        if (a) a.style.flexGrow = String(lens[i]);
      });
      const usable = nav.clientHeight - 4 * (sections.length - 1);
      const shortest = Math.min(...lens);
      nav.dataset.room = (usable * shortest) / total >= LABEL_ROOM_PX ? "labels" : "bars";
    };

    const update = () => {
      raf = 0;
      const max = scroller.scrollHeight - scroller.clientHeight;
      const st = scroller.scrollTop;
      // Reading line runs from the top of the page to the very bottom, so the last bar fills completely.
      const line = max > 0 ? st + scroller.clientHeight * (st / max) : 0;
      let active = 0;
      links.current.forEach((a, i) => {
        if (!a) return;
        a.style.setProperty("--fill", clamp01((line - tops[i]) / lens[i]).toFixed(4));
        if (line >= tops[i]) active = i;
      });
      links.current.forEach((a, i) => {
        if (!a) return;
        if (i === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };

    const onScroll = () => {
      nav.dataset.scrolling = "";
      window.clearTimeout(idle);
      idle = window.setTimeout(() => delete nav.dataset.scrolling, 700);
      if (!raf) raf = requestAnimationFrame(update);
    };

    const relayout = () => {
      measure();
      update();
    };
    relayout();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(relayout);
    ro.observe(scroller);
    const article = scroller.querySelector(".case-article");
    if (article) ro.observe(article);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
    };
  }, [sections, scrollerRef]);

  const go = (e: React.MouseEvent, i: number) => {
    e.preventDefault();
    const scroller = scrollerRef.current;
    const target = document.getElementById(sections[i].anchor);
    if (!scroller || !target) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ top: i === 0 ? 0 : target.offsetTop, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <nav ref={navRef} className="case-rail" aria-label="Sections">
      {sections.map((s, i) => (
        <a
          key={s.anchor}
          href={`#${s.anchor}`}
          ref={(el) => {
            links.current[i] = el;
          }}
          onClick={(e) => go(e, i)}
        >
          <span data-bar="" />
          <span data-label="">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
