"use client";

import { ChevronLeft, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { canScaleHome, lockHome, playClose, playOpen, reducedMotion, unlockHome } from "@/lib/case-transition";
import CaseRail, { type RailSection } from "./case-rail";

/**
 * The case study layer. Opened from the work covers it plays the andreas.vision
 * sequence over the live home page (see lib/case-transition.ts); opened by a
 * direct link it is simply the page. Close goes back in history when it was
 * opened from home, otherwise to "/".
 */
export default function CaseSheet({
  children,
  sections,
  intercepted = false,
  label,
  layout,
}: {
  children: React.ReactNode;
  sections: RailSection[];
  intercepted?: boolean;
  label: string;
  layout?: "experiment";
}) {
  const router = useRouter();
  const sheet = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const alive = useRef(true);

  // Before first paint: park the sheet below the screen, freeze home, play the open sequence.
  useLayoutEffect(() => {
    if (!intercepted) return;
    const el = sheet.current;
    if (!el) return;
    if (reducedMotion()) {
      lockHome(false);
      document.documentElement.dataset.case = "open";
      el.removeAttribute("data-enter");
      return unlockHome;
    }
    const scale = canScaleHome();
    const ctrl = new AbortController();
    lockHome(scale);
    void playOpen(el, scale, ctrl.signal);
    el.removeAttribute("data-enter");
    return () => {
      ctrl.abort();
      unlockHome();
    };
  }, [intercepted]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const close = useCallback(async () => {
    if (!intercepted) {
      router.push("/");
      return;
    }
    if (closing.current) return;
    closing.current = true;
    const el = sheet.current;
    if (el && !reducedMotion()) await playClose(el, canScaleHome());
    if (alive.current) router.back(); // skipped when the browser's back button already closed us
  }, [intercepted, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") void close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const experiment = layout === "experiment";

  return (
    <>
    {experiment && !intercepted && <div className="xp-scrim" aria-hidden />}
    <div
      ref={sheet}
      data-layout={layout}
      className="case-sheet"
      // lets the info panel stop above the section guide (see .case-panel)
      style={{ "--rail-count": sections.length } as React.CSSProperties}
      data-enter={intercepted ? "pending" : undefined}
      data-smooth-scroll-ignore=""
      role={intercepted ? "dialog" : undefined}
      aria-modal={intercepted ? true : undefined}
      aria-label={label}
    >
      {experiment && (
        <p className="xp-bar" aria-hidden>
          {label}
        </p>
      )}
      <div ref={scroller} className="case-scroll" tabIndex={-1}>
        {experiment && (
          <button type="button" className="xp-back" onClick={() => void close()}>
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            All work
          </button>
        )}
        {children}
      </div>
      {!experiment && <CaseRail sections={sections} scrollerRef={scroller} />}
      <button type="button" className="case-close" onClick={() => void close()} aria-label="Close case study" data-cursor="Close">
        <X className="h-5 w-5" strokeWidth={1.75} />
      </button>
    </div>
    </>
  );
}
