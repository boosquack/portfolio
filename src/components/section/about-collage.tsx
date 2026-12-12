"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { COLLAGE, COLLAGE_NEXT, type CollageTile } from "@/data/about";
import AutoVideo from "./auto-video";

/*
 * The collage beside the bio, ported from kushbothra.com: two columns of tiles, one drifting up and the other
 * down at 40px a second, looping forever. It pauses on hover or focus and while off screen, can be dragged,
 * and stays still under reduced motion. requestAnimationFrame only, no scroll listener.
 * Hovering a tile opens its chip: the name, then a line about it.
 */

const SPEED = 40; // px per second
const COPIES = 3;

function Tile({ t, mailto }: { t: CollageTile; mailto?: never }) {
  void mailto;
  return (
    <li
      className={`ab-tile ab-${t.shape}`}
      style={{ background: t.tone }}
      tabIndex={0}
      aria-label={`${t.name}, ${t.when}. ${t.note}`}
    >
      {t.video ? (
        <AutoVideo src={t.video} className="ab-photo" />
      ) : t.image ? (
        <img className="ab-photo" src={t.image} alt="" draggable={false} loading="lazy" />
      ) : null}
      <span className="ab-chip ab-chip-stack" aria-hidden="true">
        <span className="ab-chip-row">
          <span className="ab-chip-name">{t.name}</span>
          <span className="ab-chip-when">{t.when}</span>
        </span>
        <span className="ab-chip-note">{t.note}</span>
      </span>
    </li>
  );
}

function NextTile({ email }: { email: string }) {
  return (
    <li className="ab-tile ab-tall ab-todo" tabIndex={0} aria-label={`${COLLAGE_NEXT.label}. ${COLLAGE_NEXT.note}`}>
      <span className="ab-todo-face">
        <span className="ab-chip ab-chip-stack ab-chip-next">
          <span className="ab-chip-row">
            <span>{COLLAGE_NEXT.label}</span>
          </span>
          <span className="ab-chip-note ab-next-note">
            <span>{COLLAGE_NEXT.note}</span>
            <a className="ab-fund" href={`mailto:${email}`}>
              {COLLAGE_NEXT.cta} →
            </a>
          </span>
        </span>
      </span>
    </li>
  );
}

export default function AboutCollage({ email }: { email: string }) {
  const root = useRef<HTMLDivElement>(null);
  const lists = useRef<(HTMLUListElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wrap = (v: number, m: number) => ((v % m) + m) % m;
    let j = 0; // seconds of drift
    const extra = [0, 0]; // per column offset (px)
    let hover = false;
    let focused = false;
    let onScreen = false;
    let drag: { id: number; y: number; sign: number } | null = null;

    const paint = () => {
      lists.current.forEach((ul, a) => {
        if (!ul) return;
        const n = ul.children.length / COPIES;
        const first = (ul.children[0] as HTMLElement).offsetTop;
        const loop = (ul.children[n] as HTMLElement).offsetTop - first;
        if (!loop) return;
        const half = a ? ((ul.children[1] as HTMLElement).offsetTop - first) / 2 : 0;
        const i = wrap(SPEED * j + half + extra[a], loop);
        ul.style.transform = `translate3d(0, ${a ? i - loop : -i}px, 0)`;
      });
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
    });
    io.observe(el);

    const enter = () => (hover = true);
    const leave = () => (hover = false);
    const fin = (e: FocusEvent) => {
      if ((e.target as HTMLElement).matches(":focus-visible")) focused = true;
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const ul = (e.target as HTMLElement).closest("ul");
      const a = lists.current.indexOf(ul);
      if (a < 0) return;
      drag = { id: e.pointerId, y: e.clientY, sign: a ? 1 : -1 };
      el.dataset.dragging = "";
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = (e.clientY - drag.y) * drag.sign;
      drag.y = e.clientY;
      j += dy / SPEED;
      paint();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      delete el.dataset.dragging;
    };
    const noDrag = (e: Event) => e.preventDefault();

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    el.addEventListener("pointerdown", down);
    el.addEventListener("dragstart", noDrag);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);

    paint();
    let last = performance.now();
    let raf = requestAnimationFrame(function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!onScreen || hover || focused || drag) return;
      j += dt;
      paint();
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("dragstart", noDrag);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div ref={root} className="ab-loop" aria-label="Things I have built">
      {COLLAGE.map((col, a) => (
        <div key={a} className="ab-col">
          <ul
            className="ab-list"
            ref={(el) => {
              lists.current[a] = el;
            }}
          >
            {Array.from({ length: COPIES }).flatMap((_, c) => [
              ...col.map((t) => <Tile key={`${c}-${t.name}`} t={t} />),
              ...(a === 0 ? [<NextTile key={`${c}-next`} email={email} />] : []),
            ])}
          </ul>
        </div>
      ))}
    </div>
  );
}
