/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { Archive, Ban, BookOpen, Camera, Check, CircleHelp, Flower2, Heart, Image as Picture, Lock, MessageCircle, Mic, Moon, NotebookPen, PenLine, Search, ShieldCheck, Sparkles, Sun, User, Users } from "lucide-react";
import CaseStory from "@/components/case/case-story";
import AutoVideo from "@/components/section/auto-video";
import type { Block } from "@/data/case-studies";

/**
 * Picture blocks for case studies, so a reader can follow one by looking:
 * a journey timeline, two numbers as bars, a scope strip, numbered demo clips,
 * a screen map, people as icons, a short roadmap and a donut.
 */

const ICONS = { archive: Archive, ban: Ban, book: BookOpen, camera: Camera, check: Check, help: CircleHelp, flower: Flower2, heart: Heart, image: Picture, lock: Lock, chat: MessageCircle, mic: Mic, moon: Moon, journal: NotebookPen, pen: PenLine, search: Search, shield: ShieldCheck, spark: Sparkles, sun: Sun, people: Users } as const;

type Art = Extract<Block, { kind: "timeline" }>["items"][number]["art"];

/** Small drawings for the journey timeline. Grey shapes with one accent each. */
function Drawing({ art }: { art: Art }) {
  return (
    <svg viewBox="0 0 160 110" className="fig-art" aria-hidden>
      {art === "home" && (
        <>
          <rect className="fig-card" x="60" y="14" width="40" height="78" rx="9" />
          <rect className="fig-accent" x="68" y="30" width="24" height="7" rx="3.5" />
          <path className="fig-line" d="M68 48h24M68 58h16" />
          <rect className="fig-soft" x="14" y="26" width="30" height="30" rx="5" transform="rotate(-8 29 41)" />
          <rect className="fig-soft" x="114" y="50" width="32" height="28" rx="5" transform="rotate(7 130 64)" />
          <path className="fig-dash" d="M44 44L60 50M100 56l14 6" />
        </>
      )}
      {art === "visit" && (
        <>
          <rect className="fig-card" x="44" y="10" width="72" height="90" rx="8" />
          <rect className="fig-soft" x="66" y="4" width="28" height="12" rx="4" />
          <path className="fig-line" d="M58 34h44M58 48h34" />
          <path className="fig-pulse" d="M58 74h12l6-12 9 22 6-10h11" />
        </>
      )}
      {art === "desk" && (
        <>
          <rect className="fig-soft" x="34" y="30" width="72" height="66" rx="6" transform="rotate(-9 70 63)" />
          <rect className="fig-soft" x="48" y="24" width="72" height="68" rx="6" transform="rotate(5 84 58)" />
          <rect className="fig-card" x="44" y="18" width="72" height="72" rx="6" />
          <path className="fig-line" d="M56 36h48M56 48h48M56 60h30" />
          <path className="fig-pen" d="M92 80l34-34" />
        </>
      )}
      {art === "report" && (
        <>
          <rect className="fig-card" x="22" y="22" width="52" height="66" rx="6" />
          <path className="fig-line" d="M32 38h32M32 50h32M32 62h20" />
          <rect className="fig-card" x="88" y="22" width="52" height="66" rx="6" />
          <path className="fig-line" d="M98 38h32M98 50h32M98 62h20" />
          <path className="fig-loop" d="M62 98c12 8 26 8 38 0M100 98l-9-1M100 98l-3-8" />
        </>
      )}
    </svg>
  );
}

export default function renderFigure(b: Block, i: number) {
  switch (b.kind) {
    case "timeline":
      return (
        <ol key={i} className="fig fig-timeline">
          {b.items.map((s, n) => (
            <li key={s.title}>
              <Drawing art={s.art} />
              <span className="fig-dot" aria-hidden />
              <span className="case-mono">{String(n + 1).padStart(2, "0")}</span>
              <strong>{s.title}</strong>
              <p>{s.pain}</p>
            </li>
          ))}
        </ol>
      );
    case "bars": {
      const max = Math.max(...b.items.map((x) => x.value));
      return (
        <figure key={i} className="fig fig-bars">
          {b.items.map((x) => (
            <div key={x.label} data-strong={x.strong || undefined}>
              <b>{x.display}</b>
              <span style={{ width: `${(x.value / max) * 100}%` }} aria-hidden />
              <small>{x.label}</small>
            </div>
          ))}
          <figcaption>{b.caption}</figcaption>
        </figure>
      );
    }
    case "scope":
      return (
        <figure key={i} className="fig fig-scope">
          <ol>
            {b.items.map((s, n) => (
              <li key={s.title} data-focus={s.focus || undefined}>
                <span className="case-mono">{String(n + 1).padStart(2, "0")}</span>
                <strong>{s.title}</strong>
                <small>{s.note}</small>
              </li>
            ))}
          </ol>
          <figcaption>{b.caption}</figcaption>
        </figure>
      );
    case "story":
      return <CaseStory key={i} src={b.src} title={b.title} caption={b.caption} />;
    case "demo":
      return (
        <figure key={i} className="fig fig-demo" data-phone={b.phone || undefined}>
          <figcaption>
            <span className="case-mono">{b.n}</span>
            <strong>{b.title}</strong>
            <span>{b.text}</span>
          </figcaption>
          <AutoVideo src={b.src} poster={b.poster} label={`${b.title}: screen demo`} />
        </figure>
      );
    case "map":
      return (
        <figure key={i} className="fig fig-map">
          <ol>
            {b.steps.map((s, n) => (
              <li key={s.title}>
                <p>
                  {n + 1}. {s.title}
                </p>
                <div data-phone={s.phone || undefined}>
                  {s.shots.map((m) => (
                    <img key={m.src} src={m.src} alt={m.alt} loading="lazy" />
                  ))}
                  {s.rules?.map((r) => (
                    <span key={r} className="fig-rule">
                      {r}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <figcaption>
            {b.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </figcaption>
        </figure>
      );
    case "people":
      return (
        <div key={i} className="fig fig-people">
          {b.groups.map((g) => (
            <figure key={g.label}>
              <div aria-hidden>
                {Array.from({ length: g.count }, (_, n) => (
                  <User key={n} strokeWidth={2} />
                ))}
              </div>
              <figcaption>
                <strong>{g.label}</strong> {g.result}
              </figcaption>
            </figure>
          ))}
        </div>
      );
    case "roadmap":
      return (
        <ol key={i} className="fig fig-roadmap">
          {b.items.map((r) => (
            <li key={r.title}>
              <span className="fig-dot" aria-hidden />
              <span className="case-mono">{r.when}</span>
              <strong>{r.title}</strong>
            </li>
          ))}
        </ol>
      );
    case "donut": {
      let at = 0;
      // one accent, four strengths
      const shade = [100, 62, 36, 18];
      const colour = (n: number) => `color-mix(in srgb, var(--fig-accent) ${shade[n % 4]}%, var(--background))`;
      const stops = b.items.map((x, n) => `${colour(n)} ${at}% ${(at += x.pct)}%`).join(", ");
      return (
        <figure key={i} className="fig fig-donut">
          <div style={{ background: `conic-gradient(${stops})` }} aria-hidden>
            <p>
              <b>{b.total}</b>
              <small>{b.unit}</small>
            </p>
          </div>
          <ul>
            {b.items.map((x, n) => (
              <li key={x.label}>
                <span style={{ background: colour(n) } as CSSProperties} aria-hidden />
                <b>{x.pct}%</b> {x.label}
              </li>
            ))}
          </ul>
        </figure>
      );
    }
    case "cards":
      return (
        <ul key={i} className="fig fig-cards" data-cols={b.cols}>
          {b.items.map((c) => {
            const Icon = ICONS[c.icon as keyof typeof ICONS] ?? Sparkles;
            return (
              <li key={c.title} data-no={c.no || undefined}>
                <Icon aria-hidden strokeWidth={1.6} />
                <strong>{c.title}</strong>
                {c.text && <span>{c.text}</span>}
              </li>
            );
          })}
        </ul>
      );
    case "versus":
      return (
        <div key={i} className="fig fig-versus">
          {b.sides.map((s) => (
            <figure key={s.title} data-ok={s.ok}>
              <figcaption>
                {s.ok ? <Check aria-hidden /> : <Ban aria-hidden />}
                {s.title}
              </figcaption>
              {s.chat.map((m) => (
                <p key={m.text} data-me={m.me || undefined}>
                  {m.text}
                  {m.source && <small>{m.source}</small>}
                </p>
              ))}
            </figure>
          ))}
        </div>
      );
    case "hotspots":
      return (
        <figure key={i} className="fig fig-spots">
          <div>
            <img src={b.src} alt={b.alt} loading="lazy" />
            {b.spots.map((s, n) => (
              <span key={s.name} style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-hidden>
                {n + 1}
              </span>
            ))}
          </div>
          <ol>
            {b.spots.map((s, n) => (
              <li key={s.name}>
                <span aria-hidden>{n + 1}</span>
                <strong>{s.name}</strong> {s.goes}
              </li>
            ))}
          </ol>
          <figcaption>{b.caption}</figcaption>
        </figure>
      );
    default:
      return null;
  }
}
