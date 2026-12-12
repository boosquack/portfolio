"use client";

/* eslint-disable @next/next/no-img-element */
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_BIO, ABOUT_STORY } from "@/data/about";
import { DATA } from "@/data/resume";
import AboutCollage from "./about-collage";
import AboutWords from "./about-words";
import { dmMono, hand, inter } from "./section-fonts";

/*
 * About, laid out like kushbothra.com's #about: a card with three tabs (Bio, Story, Work) on the left that
 * stays in view while you read, and a collage of things I have built drifting on the right.
 * Bio is a headline whose two key words swap (about-words.tsx); Story is a short paragraph beside tilted
 * prints; Work is a timeline. Every line of copy lives in src/data/about.ts or src/data/resume.tsx.
 */

const TABS = ["Bio", "Story", "Work"] as const;
type Tab = (typeof TABS)[number];

function TabIcon({ tab }: { tab: Tab }) {
  if (tab === "Bio")
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="ab-icon">
        <g fill="currentColor">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="16" cy="8.6" rx="4.6" ry="6.2" transform={`rotate(${a} 16 16)`} />
          ))}
        </g>
        <circle cx="16" cy="16" r="3.6" className="ab-icon-eye" />
      </svg>
    );
  if (tab === "Story")
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" className="ab-icon">
        <path fill="currentColor" d="M5 5h10a3 3 0 0 1 3 3v3h-5a3 3 0 0 0-3 3v1H5a0 0 0 0 1 0 0V5zM19 15h5a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-6a3 3 0 0 1 4-3z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="ab-icon">
      <path fill="currentColor" d="M16 2c1.2 7 5.2 12 14 14-8.8 2-12.800 7-14 14-1.200-7-5.200-12-14-14 8.800-2 12.800-7 14-14z" />
      <path className="ab-icon-eye" d="M16 9.500c.7 3.300 2.700 5.300 6.500 6.500-3.800 1.200-5.800 3.200-6.500 6.500-.7-3.300-2.700-5.300-6.500-6.500 3.800-1.200 5.800-3.200 6.500-6.500z" />
    </svg>
  );
}

const year = (s: string) => s.match(/\d{4}/)?.[0] ?? s;

export default function AboutSection() {
  const [tab, setTab] = useState<Tab>("Bio");
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const next = e.key === "ArrowRight" || e.key === "ArrowDown";
    const prev = e.key === "ArrowLeft" || e.key === "ArrowUp";
    const to = next ? (i + 1) % TABS.length : prev ? (i + TABS.length - 1) % TABS.length : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setTab(TABS[to]);
    refs.current[to]?.focus();
  };

  const jobs = DATA.work;
  const school = DATA.education[0];

  return (
    <section id="about" className={`kw ab ${inter.className}`} aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        About
      </h2>

      <div className="ab-stage">
        <div className={`ab-rail ${dmMono.className}`} role="tablist" aria-label="About me" aria-orientation="vertical">
          {TABS.map((t, i) => (
            <button
              key={t}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${t}`}
              aria-selected={tab === t}
              aria-controls={`${uid}-panel-${t}`}
              tabIndex={tab === t ? 0 : -1}
              className="ab-tab"
              onClick={() => setTab(t)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <TabIcon tab={t} />
              <span>{t}</span>
              {tab === t ? (
                <span className="ab-you" aria-hidden="true">
                  <i />
                  <b>YOU</b>
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <div className="ab-frame">
          <i className="ab-handle" data-c="tl" aria-hidden="true" />
          <i className="ab-handle" data-c="tr" aria-hidden="true" />
          <i className="ab-handle" data-c="bl" aria-hidden="true" />
          <i className="ab-handle" data-c="br" aria-hidden="true" />

          <div className="ab-panels">
            <div role="tabpanel" id={`${uid}-panel-Bio`} aria-labelledby={`${uid}-tab-Bio`} hidden={tab !== "Bio"} className="ab-panel">
              <AboutWords className="ab-head" />
              <p className="ab-text">{ABOUT_BIO}</p>
            </div>

            <div role="tabpanel" id={`${uid}-panel-Story`} aria-labelledby={`${uid}-tab-Story`} hidden={tab !== "Story"} className="ab-panel">
              <div className="ab-story">
                <div className="ab-story-copy">
                  <p className={`ab-starter ${hand.className}`}>{ABOUT_STORY.starter}</p>
                  {ABOUT_STORY.paragraphs.map((p) => (
                    <p key={p} className="ab-text ab-text-sm">
                      {p}
                    </p>
                  ))}
                </div>
                <div className="ab-board" aria-hidden="true">
                  {ABOUT_STORY.pics.map((p) => (
                    <figure key={p.src} className="ab-print" data-position={p.position}>
                      <img src={p.src} alt="" draggable={false} loading="lazy" />
                      <figcaption className={`ab-sticky ${hand.className}`} data-tone={p.tone}>
                        {p.sticky}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>

            <div role="tabpanel" id={`${uid}-panel-Work`} aria-labelledby={`${uid}-tab-Work`} hidden={tab !== "Work"} className="ab-panel">
              <ol className="ab-work">
                {jobs.map((j) => (
                  <li key={j.company} className="ab-job">
                    <span className={`ab-when ${dmMono.className}`}>{year(j.start)}</span>
                    <span className="ab-job-body">
                      <span className="ab-job-role">{j.title}</span>
                      <span className="ab-job-co">{j.company}</span>
                    </span>
                  </li>
                ))}
                <li className="ab-job">
                  <span className={`ab-when ${dmMono.className}`}>
                    {year(school.start)}
                    {" to "}
                    {year(school.end)}
                  </span>
                  <span className="ab-job-body">
                    <span className="ab-job-role">BS Computer Science</span>
                    <span className="ab-job-co">STI College</span>
                  </span>
                </li>
              </ol>
              <a className={`ab-resume ${dmMono.className}`} href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                Resume
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <AboutCollage email={DATA.contact.email} />
        </div>
      </div>
    </section>
  );
}
