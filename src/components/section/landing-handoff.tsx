"use client";

import { useEffect } from "react";
import "./landing-handoff.css";

/**
 * The handoff from the landing to the work: as the page scrolls, the hero copy lifts away and the grass melts
 * into the page. Only sets --leave (0 to 1) on #hero; the styling is in landing-handoff.css. Scroll-derived,
 * so scrolling back up restores it. Off under reduced motion.
 */
export default function LandingHandoff() {
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55)));
      hero.style.setProperty("--leave", p.toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      hero.style.removeProperty("--leave");
    };
  }, []);

  return null;
}
