/* eslint-disable @next/next/no-img-element */
import { slugify } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import AutoVideo from "./auto-video";

type Project = (typeof DATA.projects)[number];

/** How many projects get a big case card on the left, like the three highlighted works of the reference. */
const FEATURED = 3;
/** Placeholder tiles on the wall until the user's own experiments exist: the media cycles through every project. */
const WALL_TILES = 16;

/** The few small tags above each title: event, then the first stack items. */
const tags = (p: Project): string[] => {
  const out: string[] = [];
  if (p.status) out.push(p.status);
  if ("technologies" in p) out.push(...p.technologies.slice(0, 3));
  if (out.length === 0) out.push(p.dates);
  return out.slice(0, 4);
};

/** First sentence of the description: it is the one-line client/context line under the title. */
const line = (p: Project) => {
  const d = "description" in p ? p.description : "";
  const first = d.split(/(?<=\.)\s/)[0] ?? "";
  return first;
};

const actions = (p: Project) => {
  const out: { label: string; href: string }[] = [];
  if (p.href) out.push({ label: "Visit project", href: p.href });
  if ("links" in p) for (const l of p.links) out.push({ label: l.type, href: l.href });
  return out;
};

/**
 * Selected work, laid out like andreas.vision's Work: on desktop the case cards stack on the left and a
 * two-column tile wall sits on the right (stacked below on small screens). One big rounded case card per project
 * (cover filling the card, black "View" pill in the corner), then small tags, a large title and
 * a quiet one-line context under it. Plain server markup, no scroll machinery: the card opens the
 * case study through the intercepting route (see case-transition.ts), and demo videos autoplay
 * muted. Keep this wrapper free of filters/transforms so the home page's case-open scale works.
 */
export default function WorkSection() {
  const projects = DATA.projects.slice(0, FEATURED);
  // The tile wall beside the cards (andreas.vision's right-hand column) is for small experiments. There are none
  // yet, so it is filled with duplicates of the projects' media as placeholders; replace the entries with real
  // experiments (a clip or image each, plus an optional link) when they exist.
  const media = DATA.projects.map((p) => ({ title: p.title, video: p.video, image: p.image }));
  const wall = Array.from({ length: WALL_TILES }, (_, i) => ({ ...media[i % media.length], key: `${i}` }));

  return (
    <div className="works">
      <h2 className="sr-only">Selected work</h2>
      <div className="works-studies">
      {projects.map((p) => (
        <article key={p.title} className="study">
          <Link
            href={`/work/${slugify(p.title)}`}
            scroll={false}
            className="study-lift"
            aria-label={`Open the ${p.title} case study`}
            data-cursor="View"
          >
            <span className="study-card">
              {p.video ? (
                <AutoVideo src={p.video} label={`${p.title} demo`} className="study-media" />
              ) : (
                <img src={p.image} alt={`${p.title} cover`} className="study-media" />
              )}
              <span className="study-view" aria-hidden="true">
                <span className="study-view-label">View</span>
                <span className="study-view-arrow">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </span>
            </span>
          </Link>

          <div className="study-caption">
            <ul className="study-tags" aria-label="Tags">
              {tags(p).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="study-title">{p.title}</h3>
            {line(p) && <p className="study-line">{line(p)}</p>}
            {actions(p).length > 0 && (
              <p className="study-links">
                {actions(p).map((a) => (
                  <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" data-cursor="Open">
                    {a.label} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                ))}
              </p>
            )}
          </div>
        </article>
      ))}
      </div>

      <ul className="works-wall" aria-label="More from the projects">
        {wall.map((w) => (
          <li key={w.key}>
            <Link href={`/work/${slugify(w.title)}`} scroll={false} className="wall-tile" aria-label={`Open the ${w.title} case study`} data-cursor="View">
              {w.video ? (
                <AutoVideo src={w.video} className="wall-media" />
              ) : (
                <img src={w.image} alt="" className="wall-media" />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
