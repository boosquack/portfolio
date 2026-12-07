"use client";

import { useEffect, useRef } from "react";

export type RailSection = { anchor: string; label: string };

/**
 * Left scroll guide (follows the Fallow reference): a short dash and a label per
 * section. The current section's dash stretches and turns dark, and its label
 * follows it. Clicking a label scrolls the sheet to that section.
 *
 * The active section is found from a rAF-batched scroll handler on the sheet's
 * own scroller and written straight to aria-current, so React never re-renders
 * while scrolling.
 */
export default function CaseRail({
  sections,
  scrollerRef,
}: {
  sections: RailSection[];
  scrollerRef: React.RefObject<HTMLElement | null>;
}) {
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let tops: number[] = [];
    let raf = 0;

    // offsetTop ignores transforms, so this is right even while the sheet is still scaling in.
    const measure = () => {
      tops = sections.map((s) => document.getElementById(s.anchor)?.offsetTop ?? 0);
      tops[0] = 0;
    };

    const update = () => {
      raf = 0;
      const max = scroller.scrollHeight - scroller.clientHeight;
      const st = scroller.scrollTop;
      // A section is current once its top passes 40% down the screen; at the very bottom the last one is.
      const line = st + scroller.clientHeight * 0.4;
      let active = 0;
      tops.forEach((t, i) => {
        if (line >= t) active = i;
      });
      if (max > 0 && st >= max - 2) active = tops.length - 1;
      links.current.forEach((a, i) => {
        if (!a) return;
        if (i === active) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };

    const onScroll = () => {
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
    };
  }, [sections, scrollerRef]);

  const go = (e: React.MouseEvent, i: number) => {
    e.preventDefault();
    const scroller = scrollerRef.current;
    const target = document.getElementById(sections[i].anchor);
    if (!scroller || !target) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({ top: i === 0 ? 0 : target.offsetTop - 24, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <nav className="case-rail" aria-label="Sections">
      {sections.map((s, i) => (
        <a
          key={s.anchor}
          href={`#${s.anchor}`}
          ref={(el) => {
            links.current[i] = el;
          }}
          onClick={(e) => go(e, i)}
        >
          <span data-dash="" aria-hidden />
          <span data-label="">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
