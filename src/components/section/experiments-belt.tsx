"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import AutoVideo from "./auto-video";

export type BeltTile = {
  key: string;
  href: string;
  label: string;
  title: string;
  image?: string;
  video?: string;
  poster?: string;
  /** A standalone page under public/: opens in its own tab. */
  external?: boolean;
};

/** Tile sizes cycle like the reference's belt: a ragged row, all sitting on one baseline. */
const HEIGHTS = [396, 310, 356, 283, 376, 330];
const WIDTHS = [266, 393, 274, 351, 219, 425, 576, 437, 495, 175, 555, 458];
/** Seconds the belt takes to advance by one tile (the reference's 2.6). */
const STEP_SECONDS = 2.6;
/** Tiles on the right of the screen start each step up to this many seconds after those on the left, so the row ripples. */
const RIPPLE_SECONDS = 0.9;

const wrap = (v: number, m: number) => ((v % m) + m) % m;

type Layout = { k: number; gap: number; view: number };

/**
 * Experiments belt, ported from kushbothra.com. It is time-driven, not scroll-driven: while it is on screen the row
 * glides left on its own, advancing one tile every 2.6s with an ease that breathes (a little linear drift plus a
 * cosine ease), and the tiles toward the right edge lag the left ones by up to 0.9s. The row loops forever (the
 * tiles are repeated enough to fill the screen) and can be dragged. It pauses off screen, on keyboard focus and
 * during a drag, and under reduced motion it stays still and scrolls by hand.
 * Driven by requestAnimationFrame; there is no scroll listener.
 */
export default function ExperimentsBelt({ tiles }: { tiles: BeltTile[] }) {
  const track = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLLIElement | null)[]>([]);
  const clock = useRef({ n: 0, r: 0 });
  const [layout, setLayout] = useState<Layout>({ k: 1, gap: 48, view: 0 });
  const [reduced, setReduced] = useState(false);

  // Track width and breakpoint (the same 809px the stylesheet uses for the smaller tile scale).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => {
      const small = matchMedia("(max-width: 809px)").matches;
      const next = { k: small ? 0.74 : 1, gap: small ? 28 : 48, view: el.clientWidth };
      setLayout((prev) => (prev.k === next.k && prev.gap === next.gap && prev.view === next.view ? prev : next));
      setReduced(mq.matches);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    mq.addEventListener("change", read);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", read);
    };
  }, []);

  const N = tiles.length;
  const widths = tiles.map((_, i) => WIDTHS[i % WIDTHS.length] * layout.k);
  const unit = widths.reduce((sum, w) => sum + w + layout.gap, 0);
  const copies = reduced || !layout.view || unit <= 0 ? 1 : Math.ceil(layout.view / unit) + 2;
  const items: { k: number; i: number; x: number; w: number }[] = [];
  for (let k = 0, x = 0; k < copies * N; k++) {
    const w = widths[k % N];
    items.push({ k, i: k % N, x, w });
    x += w + layout.gap;
  }

  useEffect(() => {
    const el = track.current;
    if (!el || reduced || !layout.view || unit <= 0) return;
    const total = copies * unit;
    const step = unit / N;
    const view = layout.view;
    const c = clock.current;

    // Distance travelled after `e` seconds: a tile step every 2.6s, mostly eased, with a little constant drift.
    const travelled = (e: number) => {
      const q = Math.max(0, e) / STEP_SECONDS;
      const f = q - Math.floor(q);
      return step * (Math.floor(q) + (0.28 * f + 0.72 * (0.5 - 0.5 * Math.cos(Math.PI * f))));
    };
    const place = (x: number) => {
      const at = wrap(x - travelled(c.n) - c.r + unit, total) - unit;
      const lag = RIPPLE_SECONDS * Math.max(0, Math.min(1, at / view));
      return wrap(x - travelled(c.n - lag) - c.r + unit, total) - unit;
    };
    const paint = () => {
      items.forEach((it, idx) => {
        const s = slides.current[idx];
        if (s) s.style.transform = `translate3d(${place(it.x).toFixed(2)}px, 0, 0)`;
      });
    };

    let onScreen = false;
    let focused = false;
    let drag: { id: number; x: number; moved: number } | null = null;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    io.observe(el);

    const onFocusIn = (e: FocusEvent) => {
      if ((e.target as HTMLElement).matches(":focus-visible")) focused = true;
    };
    const onFocusOut = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
    };
    const onPointer = () => {
      focused = false;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button === 0) drag = { id: e.pointerId, x: e.clientX, moved: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      drag.moved += Math.abs(dx);
      c.r -= dx;
      paint();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved > 6) {
        const stop = (ev: Event) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
        el.addEventListener("click", stop, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
      }
      drag = null;
    };
    const noDrag = (e: Event) => e.preventDefault();

    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("dragstart", noDrag);
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("pointerdown", onPointer, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);

    paint();
    let last = performance.now();
    let raf = requestAnimationFrame(function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!onScreen || focused || drag) return;
      c.n += dt;
      paint();
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("dragstart", noDrag);
      removeEventListener("pointermove", onPointer);
      removeEventListener("pointerdown", onPointer);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
    };
    // items is derived from the values below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout, reduced, N, copies, unit]);

  return (
    <div
      ref={track}
      className="kx-track"
      data-reduced={reduced ? "" : undefined}
      style={{ "--k": layout.k } as CSSProperties}
    >
      <ul className="kx-belt" style={{ width: unit }}>
        {items.map((it, idx) => {
          const t = tiles[it.i];
          const copy = it.k >= N;
          return (
            <li
              key={it.k}
              ref={(el) => {
                slides.current[idx] = el;
              }}
              className="kx-slide"
              aria-hidden={copy || undefined}
              style={
                {
                  "--w": `${WIDTHS[it.i % WIDTHS.length]}px`,
                  "--h": `${HEIGHTS[it.i % HEIGHTS.length]}px`,
                  transform: `translate3d(${it.x}px, 0, 0)`,
                } as CSSProperties
              }
            >
              <Link
                href={t.href}
                scroll={false}
                prefetch={t.external ? false : undefined}
                target={t.external ? "_blank" : undefined}
                rel={t.external ? "noopener" : undefined}
                className="kx-tile"
                aria-label={`Open ${t.title}`}
                tabIndex={copy ? -1 : undefined}
                data-cursor="View"
              >
                <span className="kx-top" aria-hidden="true">
                  <span className="kx-tab">
                    <i className="kx-dot" />
                    <span>{t.label}</span>
                  </span>
                  <svg className="kx-slant" viewBox="0 0 80 72" preserveAspectRatio="none">
                    <path d="M 0 0 L 35.776 36 L 61.118 63 L 62.618 64.341 C 67.456 68.669 73.542 71.35 80 72 L 80 72 L 0 72 Z" fill="currentColor" />
                  </svg>
                </span>
                <span className="kx-image">
                  {t.video ? <AutoVideo src={t.video} poster={t.poster} /> : <img src={t.image} alt="" loading="lazy" />}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
