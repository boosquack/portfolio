"use client";

import { createScrollSound, type ScrollSound } from "@/lib/scroll-sound";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const KEY = "portfolio.sound";

/**
 * Sound switch, off by default (browsers block audio until you interact, and
 * unrequested sound is rude). Turning it on starts the scroll sound. The choice
 * is remembered; when it was on, the sound wakes at the first click, key press
 * or tap (scrolling alone does not count as a gesture, so browsers keep the
 * audio locked until then). The label only says "on" while sound is truly live.
 */
export default function SoundToggle() {
  const [live, setLive] = useState(false); // audio is actually running
  const [armed, setArmed] = useState(false); // remembered as on, waiting for a gesture
  const engine = useRef<ScrollSound | null>(null);

  const get = () => (engine.current ??= createScrollSound());

  useEffect(() => {
    let remembered = false;
    try {
      remembered = localStorage.getItem(KEY) === "1";
    } catch {}
    if (!remembered) return;
    setArmed(true);
    const wake = (e: Event) => {
      // A press on the switch itself is handled by its own click.
      if (e.target instanceof Element && e.target.closest(".sound-toggle")) return;
      get().start();
      setLive(true);
      setArmed(false);
      remove();
    };
    const remove = () => {
      window.removeEventListener("pointerdown", wake, true);
      window.removeEventListener("keydown", wake, true);
      window.removeEventListener("touchend", wake, true);
    };
    window.addEventListener("pointerdown", wake, true);
    window.addEventListener("keydown", wake, true);
    window.addEventListener("touchend", wake, true);
    return () => {
      remove();
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  const toggle = () => {
    const turnOn = !(engine.current?.running() ?? false);
    try {
      localStorage.setItem(KEY, turnOn ? "1" : "0");
    } catch {}
    if (turnOn) get().start();
    else engine.current?.stop();
    setLive(turnOn);
    setArmed(false);
  };

  const Icon = live ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      className="sound-toggle"
      onClick={toggle}
      aria-pressed={live}
      aria-label={live ? "Turn scroll sound off" : "Turn scroll sound on"}
    >
      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      <span>{live ? "Sound on" : armed ? "Click for sound" : "Sound off"}</span>
    </button>
  );
}
