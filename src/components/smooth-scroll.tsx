"use client";

import { useEffect } from "react";

/**
 * Smooth (eased) wheel scrolling, matching the feel of nam-dang.com, which uses
 * Lenis (lerp 0.1): each frame the page covers ~10% of the
 * remaining distance, so it glides and settles instead of stepping.
 *
 * Small and dependency-free on purpose. Only mouse-wheel and trackpad input is
 * smoothed; touch, keyboard, scrollbar drags and anchor jumps stay native and
 * simply cancel any glide in progress. Nothing here touches React state, and it
 * does not listen to scroll events. Skipped for reduced motion and touch devices.
 */
const LERP = 0.09; // share of the remaining distance covered per 60fps frame
const WHEEL_SPEED = 0.8; // 1 = scroll exactly as far as the wheel reports; lower is slower
const MAX_STEP = 110; // cap per wheel event so a hard flick can't throw the page
const LINE_PX = 100 / 6; // Lenis's pixel size of one wheel "line" (Firefox mice report lines)
const STOP_PX = 0.4;

const canScroll = (el: Element, dy: number) => {
  const s = getComputedStyle(el);
  if (!/(auto|scroll)/.test(s.overflowY)) return false;
  if (el.scrollHeight <= el.clientHeight + 1) return false;
  return dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1;
};

// True when the wheel should scroll an inner scroller (textarea, dialog list...).
const innerScroller = (start: EventTarget | null, dy: number) => {
  let el = start instanceof Element ? start : null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.hasAttribute("data-smooth-scroll-ignore") || canScroll(el, dy)) return true;
    el = el.parentElement;
  }
  return false;
};

export default function SmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(pointer: coarse)").matches;
    if (reduced || touch) return;

    let target = 0;
    let raf = 0;
    let last = 0;
    const max = () => document.documentElement.scrollHeight - innerHeight;

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = 1 - Math.pow(1 - LERP, dt / (1000 / 60)); // frame-rate independent
      const y = window.scrollY;
      const next = y + (target - y) * k;
      if (Math.abs(target - next) < STOP_PX) {
        window.scrollTo(0, target);
        raf = 0;
        return;
      }
      window.scrollTo(0, next);
      raf = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || e.deltaY === 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (innerScroller(e.target, e.deltaY)) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? LINE_PX : e.deltaMode === 2 ? innerHeight : 1;
      const step = Math.max(-MAX_STEP, Math.min(MAX_STEP, e.deltaY * unit * WHEEL_SPEED));
      if (!raf) {
        target = window.scrollY; // re-read: keyboard/anchors may have moved the page
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
      target = Math.max(0, Math.min(max(), target + step));
    };

    const cancel = () => stop();

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", cancel);
    window.addEventListener("pointerdown", cancel);
    window.addEventListener("hashchange", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("hashchange", cancel);
      document.removeEventListener("visibilitychange", cancel);
    };
  }, []);

  return null;
}
