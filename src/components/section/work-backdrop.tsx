"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { slugify } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import "./work-backdrop.css";

/**
 * The page edges around the Work section (follows terishim.com): a gray strip on each side that fills with
 * the hovered or focused project's colour field, and a soft blur along the bottom of the window.
 * Portalled to <body> because position: fixed breaks inside .site-frame during the case-open scale.
 */
export default function WorkBackdrop() {
  const ref = useRef<HTMLSpanElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section) return;
    queueMicrotask(() => setHost(document.body)); // not rAF: it stalls in a background tab

    // on while the Work section crosses the middle of the window, so the hero stays clean
    const middle = new IntersectionObserver(([e]) => setShown(e.isIntersecting), {
      rootMargin: "-50% 0px -50% 0px",
    });
    middle.observe(section);

    // the blur steps aside for the footer
    const footer = document.querySelector("footer");
    const end = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting));
    if (footer) end.observe(footer);

    const pick = (e: Event) => {
      const bay = (e.target as Element).closest?.(".wb-bay");
      setActive(bay?.getAttribute("href")?.split("/").pop() ?? null);
    };
    const clear = () => setActive(null);
    section.addEventListener("pointerover", pick);
    section.addEventListener("pointerleave", clear);
    section.addEventListener("focusin", pick);
    section.addEventListener("focusout", clear);

    return () => {
      middle.disconnect();
      end.disconnect();
      section.removeEventListener("pointerover", pick);
      section.removeEventListener("pointerleave", clear);
      section.removeEventListener("focusin", pick);
      section.removeEventListener("focusout", clear);
    };
  }, []);

  return (
    <>
      <span ref={ref} hidden />
      {host &&
        createPortal(
          <div className="wbd" data-shown={shown || undefined} data-footer={atFooter || undefined} aria-hidden="true">
            {(["left", "right"] as const).map((side) => (
              <div key={side} className={`wbd-side wbd-${side}`}>
                {DATA.projects.map((p) => {
                  const slug = slugify(p.title);
                  return (
                    <span
                      key={slug}
                      className="wbd-field"
                      data-on={active === slug || undefined}
                      style={{ backgroundImage: `url(/thumbs/bays/field/${slug}.jpg)` }}
                    />
                  );
                })}
              </div>
            ))}
            <span className="wbd-rule" style={{ left: "7.48vw" }} />
            <span className="wbd-rule" style={{ left: "21.15vw" }} />
            <div className="wbd-fade" />
          </div>,
          host
        )}
    </>
  );
}
