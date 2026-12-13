"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * A cover video that has a soundtrack. It loops silently while on screen; the
 * button under it restarts it with sound. Scrolling it out of view mutes it again.
 */
export default function CaseFilm({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  // back to the silent loop
  const quiet = (v: HTMLVideoElement) => {
    v.muted = true;
    v.loop = true;
    setSound(false);
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!reduced) void v.play().catch(() => {});
        } else {
          v.pause();
          quiet(v);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (sound) return quiet(v);
    v.currentTime = 0;
    v.muted = false;
    v.loop = false;
    setSound(true);
    void v.play().catch(() => quiet(v));
  };

  return (
    <div className="case-film">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onEnded={(e) => {
          quiet(e.currentTarget);
          void e.currentTarget.play().catch(() => {});
        }}
      />
      <button type="button" className="case-film-sound" onClick={toggle} data-cursor={sound ? "Mute" : "Play"}>
        {sound ? <Volume2 aria-hidden className="h-4 w-4" /> : <VolumeX aria-hidden className="h-4 w-4" />}
        {sound ? "Mute" : "Play with sound"}
      </button>
    </div>
  );
}
