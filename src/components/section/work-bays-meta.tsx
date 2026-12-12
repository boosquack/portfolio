"use client";

import { useEffect, useRef, useState } from "react";

/** Greeting by the visitor's own clock, in Cebuano. */
function greeting(hour: number) {
  if (hour < 5) return "Wala pa ka natulog?";
  if (hour < 11) return "Maayong buntag.";
  if (hour < 13) return "Maayong udto.";
  if (hour < 18) return "Maayong hapon.";
  return "Maayong gabii.";
}

/** "4:44AM * greeting" line. Empty until mounted, so server and client markup match. */
export function BaysClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="wb-kicker">
      {now && (
        <>
          <time>
            {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s/g, "")}
          </time>
          <span aria-hidden="true">*</span>
          <span lang="ceb">{greeting(now.getHours())}</span>
        </>
      )}
    </p>
  );
}

/**
 * The sidebar replaces the floating header while it is on screen: marks <html data-rail> when this section
 * reaches the top of the window. CSS only acts on it at desktop widths.
 */
export function BaysHeaderSwap() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      ([entry]) => root.toggleAttribute("data-rail", entry.isIntersecting),
      { rootMargin: "0px 0px -85% 0px" }
    );
    io.observe(section);
    return () => {
      io.disconnect();
      root.removeAttribute("data-rail");
    };
  }, []);

  return <span ref={ref} hidden />;
}
