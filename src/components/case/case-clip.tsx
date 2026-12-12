"use client";

import AutoVideo from "@/components/section/auto-video";
import { animate, scroll } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * One screen recording in a grey panel that grows into place as it is scrolled to,
 * as on the experiment sheets of kushbothra.com. Plays only while on screen.
 */
export default function CaseClip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = track.current?.closest<HTMLElement>(".case-scroll");
    if (!track.current || !panel.current || !container) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return scroll(animate(panel.current, { scale: [0.8, 1], y: ["30%", "0%"] }, { ease: "linear" }), {
      container,
      target: track.current,
      offset: ["start end", "start 0.45"],
    });
  }, []);

  return (
    <div ref={track} className="xp-clip">
      <div ref={panel}>
        <AutoVideo src={src} poster={poster} label={label} />
      </div>
    </div>
  );
}
