/* eslint-disable @next/next/no-img-element */
import { slugify } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import Link from "next/link";
import AutoVideo from "./auto-video";
import HeadlinePerch from "./headline-perch";
import LandingHandoff from "./landing-handoff";
import PageRail from "./page-rail";
import Reveal from "./reveal";
import WorkBackdrop from "./work-backdrop";
import { BaysClock, BaysHeaderSwap } from "./work-bays-meta";

type Project = (typeof DATA.projects)[number];

/** One short line per project, shown beside its name on the card. */
const TAGLINES: Record<string, string> = {
  naya: "Connected care for the whole maternal journey.",
  gabaypoz: "Best-fit college programs for Pozorrubians.",
  himmel: "A family memory archive for OFW families.",
  noot: "A workday app for the person clocking in.",
  "camiguin-trip": "One place for our family trip plan.",
  latag: "One set of tasks, four views.",
};

function Bay({ project: p }: { project: Project }) {
  const slug = slugify(p.title);

  return (
    <Reveal as="li" amount={0.2}>
      <Link
        href={`/work/${slug}`}
        scroll={false}
        className="wb-bay"
        aria-label={`Open the ${p.title} case study`}
        data-cursor="View Project"
      >
        {p.video ? (
          <AutoVideo src={p.video} label={`${p.title} demo`} className="wb-media" />
        ) : (
          <img src={`/thumbs/bays/${slug}.jpg`} alt={`${p.title} cover`} className="wb-media" />
        )}
        <span className="wb-corner" aria-hidden="true">
          <span>{p.dates}</span>
          {p.status && <span>{p.status}</span>}
        </span>
        <span className="wb-identity" aria-hidden="true">
          <strong>{p.title}</strong>
          <span>{TAGLINES[slug]}</span>
        </span>
      </Link>
    </Reveal>
  );
}

/**
 * The first section after the landing, laid out like terishim.com (the owner's reference): a sticky sidebar
 * (sections on top, contacts at the bottom), a clock line and statement, then one large card per project.
 * The sidebar uses position: sticky, not fixed, so the case-open scale of .site-frame keeps working.
 */
export default function WorkBays() {
  return (
    <div className="wb">
      <BaysHeaderSwap />
      <WorkBackdrop />
      <LandingHandoff />
      <PageRail current="Work" />
      <div className="wb-column">
        <div className="wb-intro">
          <BaysClock />
          <h2>
            Joshua Alvarez is a product engineer who listens to people, digs into the data, and builds <em>what they actually need</em>.
          </h2>
          <HeadlinePerch />
        </div>
        <ul className="wb-list">
          {DATA.projects.map((p) => (
            <Bay key={p.title} project={p} />
          ))}
        </ul>
      </div>
    </div>
  );
}
