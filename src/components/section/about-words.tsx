"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ABOUT_WORDS } from "@/data/about";

/*
 * The About headline, ported from kushbothra.com: "Building at the intersection of {a} and {b}." Each slot swaps
 * its word every 4s (the second slot 2s behind the first), starting 2s after the line scrolls into view, and each
 * word wears a design tool or devtools look. Slots are sized from a hidden measuring row so the line never jumps.
 * Timers only run while the line is on screen and motion is allowed.
 */

type Word = { readonly text: string; readonly look: string };
type Size = { w: number; h: number };

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Dressed({ word, size }: { word: Word; size?: Size }) {
  const w = size ? Math.round(size.w) : 0;
  const h = size ? Math.round(size.h) : 0;
  let dress = null;
  switch (word.look) {
    case "select":
      dress = (
        <span className="sw-frame">
          <i data-c="tl" />
          <i data-c="tr" />
          <i data-c="bl" />
          <i data-c="br" />
        </span>
      );
      break;
    case "keys":
      dress = (
        <span className="sw-keys">
          <i />
          <i />
        </span>
      );
      break;
    case "redline":
      dress = (
        <span className="sw-redline">
          <span className="sw-redNum">{w || ""}</span>
        </span>
      );
      break;
    case "inspect":
      dress = (
        <>
          <span className="sw-tint" />
          <span className="sw-tag">
            <b>span</b>
            <em>.{word.text}</em>
            <span className="sw-size">{size ? `${w} × ${h}` : ""}</span>
          </span>
        </>
      );
      break;
    case "diff":
      dress = (
        <span className="sw-diff">
          <span className="sw-plus">+</span>
        </span>
      );
      break;
    case "pixel":
      dress = <span className="sw-pixelShadow">{word.text}</span>;
      break;
  }
  return (
    <span className={`sw-word sw-look-${word.look}`}>
      <span className="sw-dress" aria-hidden="true">
        {dress}
      </span>
      <span className="sw-text">{word.text}</span>
    </span>
  );
}

function Slot({ words, offset, run }: { words: readonly Word[]; offset: number; run: boolean }) {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [sizes, setSizes] = useState<Size[]>([]);
  const measure = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const el = measure.current;
    if (!el) return;
    const read = () =>
      setSizes([...el.children].map((c) => {
        const r = c.getBoundingClientRect();
        return { w: r.width, h: r.height };
      }));
    read();
    const ro = new ResizeObserver(read);
    [...el.children].forEach((c) => ro.observe(c));
    void document.fonts?.ready.then(read);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!run) return;
    let interval = 0;
    const tick = () =>
      setCur((c) => {
        setPrev(c);
        return (c + 1) % words.length;
      });
    const start = window.setTimeout(() => {
      tick();
      interval = window.setInterval(tick, 4000);
    }, 2000 + offset);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [run, offset, words.length]);

  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 700);
    return () => clearTimeout(t);
  }, [prev, cur]);

  const width = sizes[cur]?.w;
  return (
    <span className="sw-slot" style={width ? { width } : undefined} aria-hidden="true">
      {prev !== null && prev !== cur ? (
        <span className="sw-out" key={`out-${prev}-${cur}`}>
          <Dressed word={words[prev]} size={sizes[prev]} />
        </span>
      ) : null}
      <span className={prev === null ? "sw-still" : "sw-in"} key={`in-${cur}`}>
        <Dressed word={words[cur]} size={sizes[cur]} />
      </span>
      <span ref={measure} className="sw-measure">
        {words.map((w) => (
          <span key={w.text} className={`sw-word sw-look-${w.look}`}>
            <span className="sw-text">{w.text}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

export default function AboutWords({ className }: { className?: string }) {
  const line = useRef<HTMLParagraphElement>(null);
  const [seen, setSeen] = useState(false);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = line.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true);
        setRun(entry.isIntersecting && !reduced);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const label = `Building at the intersection of ${ABOUT_WORDS.first[0].text} and ${ABOUT_WORDS.second[0].text}.`;
  return (
    <div className="sw-fit">
      <p ref={line} className={`sw-line ${className ?? ""}`} data-on={seen ? "" : undefined}>
        <span className="sr-only">{label}</span>
        <span aria-hidden="true">Building at the intersection of </span>
        <br className="sw-brk" />
        <Slot words={ABOUT_WORDS.first} offset={0} run={run} />
        <span aria-hidden="true"> and </span>
        <Slot words={ABOUT_WORDS.second} offset={2000} run={run} />
        <span aria-hidden="true">.</span>
      </p>
    </div>
  );
}
