/* eslint-disable @next/next/no-img-element */
import { slugify } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import { ChevronsRight } from "lucide-react";
import Link from "next/link";
import AutoVideo from "./auto-video";
import ExperimentsBelt, { type BeltTile } from "./experiments-belt";
import Reveal, { Letters } from "./reveal";
import { dmMono, hand, inter } from "./section-fonts";

type Project = (typeof DATA.projects)[number];

/** Tiles on the Experiments belt until real experiments exist: the projects' media, repeated. */
const BELT_TILES = 18;

/** Real experiments. Each one takes a placeholder's slot on the belt. */
const DUNGAW: BeltTile = {
  key: "dungaw",
  href: "/experiments/dungaw.html",
  label: "DUNGAW",
  title: "Dungaw, a world clock with a view",
  video: "/experiments/dungaw-demo.mp4",
  poster: "/experiments/dungaw-poster.jpg",
  external: true,
};

/** The tabs that pop up over a card on hover, like the reference's "SWIFT" and "SSC'26 APP WINNER". */
const TAGS: Record<string, string[]> = {
  naya: ["Product", "Health", "Flutter"],
  gabaypoz: ["Data", "Community"],
  himmel: ["Design", "AI", "OFW families"],
  noot: ["Product", "Web app", "Prototype"],
  "camiguin-trip": ["Design", "Web app", "Prototype"],
  latag: ["Product", "Web app", "AI"],
};
const tags = (p: Project): string[] => TAGS[slugify(p.title)] ?? [];

const blurb = (p: Project) => ("description" in p ? p.description : "");

/** Hand drawn double underline under the small labels. */
function Underline() {
  return (
    <svg viewBox="0 0 74 14" aria-hidden="true" preserveAspectRatio="none" className="kw-underline">
      <path d="M2 3 C20 1 52 1.5 72 2.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10 7.5 C26 6 50 6.5 64 7.2" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M18 12 C30 11 46 11.4 56 11.8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Featured Works and Experiments, laid out like kushbothra.com's home: a handwritten label over a big serif
 * title, a yellow note beside it, a two column list of projects (image, then date, title and a short blurb),
 * then a belt of small experiments that slides as you scroll. Plain server markup apart from the belt; each card
 * opens the case study through the intercepting route (see case-transition.ts). Keep this wrapper free of
 * filters/transforms so the home page's case-open scale works.
 */
export function FeaturedWorks() {
  const projects = DATA.projects;

  return (
    <section className={`kw ${inter.className}`} aria-labelledby="featured-title">
      <Reveal className="kw-head" amount={0.4}>
        <div className="kw-words">
          <p className={`kw-hand ${hand.className}`}>
            explore my work!
            <Underline />
          </p>
          <h2 id="featured-title" className="kw-title" aria-label="Featured Works">
            <Letters text="Featured Works" />
          </h2>
        </div>
        <p className="kw-note">My recent projects: some are live, some still in progress</p>
      </Reveal>

      <ul className="kw-list">
        {projects.map((p) => (
          <Reveal as="li" key={p.title} amount={0.25}>
            <Link
              href={`/work/${slugify(p.title)}`}
              scroll={false}
              className="kw-row"
              aria-label={`Open the ${p.title} case study`}
              data-cursor="View"
            >
              <span className="kw-card">
                {p.video ? (
                  <AutoVideo src={p.video} label={`${p.title} demo`} className="kw-media" />
                ) : (
                  <img src={p.image} alt={`${p.title} cover`} className="kw-media" />
                )}
                <span className={`kw-tags ${inter.className}`} aria-hidden="true">
                  {tags(p).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                {p.status && <span className={`kw-sticker ${dmMono.className}`}>{p.status}</span>}
              </span>
              <span className="kw-info">
                <span className={`kw-date ${dmMono.className}`}>{p.dates}</span>
                <span className="kw-name">{p.title}</span>
                <span className="kw-blurb">{blurb(p)}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Experiments() {
  const projects = DATA.projects;
  const github = DATA.contact.social.GitHub.url;

  // Placeholders: cycle the projects' media across the belt. Replace with real experiments (a clip or image each,
  // a label and a link) when they exist.
  const tiles: BeltTile[] = Array.from({ length: BELT_TILES }, (_, i) => {
    const p = projects[i % projects.length];
    return {
      key: `${i}`,
      href: `/work/${slugify(p.title)}`,
      label: (p.status || p.dates || "2026").toUpperCase(),
      title: p.title,
      image: p.image || undefined,
      video: p.video || undefined,
    };
  });

  tiles[2] = DUNGAW; // third from the left, so it is on screen when the belt starts

  return (
    <section id="experiments" className={`kx ${inter.className}`} aria-labelledby="experiments-title">
      <Reveal className="kw-head" amount={0.4}>
        <div className="kw-words">
          <p className={`kw-hand ${hand.className}`}>
            things i play with.
            <Underline />
          </p>
          <h2 id="experiments-title" className="kw-title" aria-label="Experiments">
            <Letters text="Experiments" />
          </h2>
        </div>
        <a className={`kx-all ${dmMono.className}`} href={github} target="_blank" rel="noopener noreferrer" data-cursor="Open">
          <span className="kx-all-icon" aria-hidden="true">
            <ChevronsRight className="h-4 w-4" strokeWidth={2} />
          </span>
          View all experiments
        </a>
      </Reveal>
      <ExperimentsBelt tiles={tiles} />
    </section>
  );
}
