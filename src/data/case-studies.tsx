import { DATA } from "@/data/resume";
import { NAYA } from "@/data/case-naya";
import { GABAYPOZ } from "@/data/case-gabaypoz";
import { HIMMEL } from "@/data/case-himmel";
import { NOOT } from "@/data/case-noot";
import { CAMIGUIN } from "@/data/case-camiguin";
import { LATAG } from "@/data/case-latag";

/**
 * Case study content, one entry per project in DATA.projects.
 *
 * HOW TO WRITE ONE: find your project in CASE_OVERRIDES at the bottom and fill in
 * `summary`, `tags` and `sections`. Every section becomes a bar in the left
 * scroll guide (its `label`) and a block of the page (its `title` and `blocks`).
 * The first section always carries the title, summary, details and cover, so
 * give it only the extra blocks you want under the cover. Anything you leave out
 * falls back to the placeholder scaffold below.
 */

/** Which typeface a specimen card is set in. sans/mono are Naya's Plex pair; the rest are Himmel's trio. */
export type SpecimenFace = "sans" | "mono" | "himmel-script" | "himmel-serif" | "himmel-sans";

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "image"; src: string; alt: string; caption?: string }
  | { kind: "quote"; text: string; by?: string }
  | { kind: "stats"; items: { value: string; label: string }[] }
  /** Bold lead-in lines: a short label, then the sentence it introduces. */
  | { kind: "leads"; items: { lead: string; text: string }[] }
  /** Screen recording in a grey panel. */
  | { kind: "clip"; src: string; poster: string; label: string }
  /** Two images side by side. */
  | { kind: "pair"; items: { src: string; alt: string }[] }
  /** Italic closing line. */
  | { kind: "sign"; text: string }
  /** Proportion bar plus legend. `weight` is the rough share of the screen (0 = legend only). */
  | { kind: "palette"; items: { name: string; hex: string; role: string; weight: number }[] }
  /** Type specimen cards, rendered in the real fonts. */
  | { kind: "specimen"; items: { face: SpecimenFace; name: string; weights: string; role: string; sample: string }[] }
  /** Diagram built in markup. One row per lane, nodes joined by arrows. */
  | { kind: "flow"; lanes: { name: string; nodes: { label: string; note?: string; tone?: "rule" | "model" | "human" | "data" }[] }[] }
  /** Outbound links, e.g. the live app and the source. Opens in a new tab. */
  | { kind: "links"; items: { label: string; href: string; note?: string }[] }
  /** Two audiences' needs side by side. */
  | { kind: "tension"; heads: [string, string]; rows: [string, string][]; note?: string }
  /** Numbered steps across a journey, each with the point where it breaks. */
  | { kind: "journey"; items: { title: string; text: string; pain: string }[] }
  /** Scope call: what was on the table, then what it narrowed to. */
  | { kind: "shift"; from: { title: string; chips: string[] }; to: { title: string; items: { name: string; text: string }[] } }
  /** A "How might we" question; `text` finishes the sentence. */
  | { kind: "hmw"; text: string }
  /** Numbered decision heading. Numbers follow the order on the page. */
  | { kind: "decision"; title: string; tag: string; note: string }
  /** One version of a design: screenshot plus what worked and what did not. */
  | { kind: "stage"; label: string; note: string; final?: boolean; phone?: boolean; image?: { src: string; alt: string }; marks: { ok: boolean; text: string }[] }
  /** Numbered takeaways. */
  | { kind: "reflect"; items: { title: string; text: string }[] }
  /** Picture blocks, drawn in components/case/case-figures.tsx. */
  | { kind: "timeline"; items: { title: string; pain: string; art: "home" | "visit" | "desk" | "report" }[] }
  | { kind: "bars"; items: { value: number; display: string; label: string; strong?: boolean }[]; caption: string }
  | { kind: "scope"; items: { title: string; note: string; focus?: boolean }[]; caption: string }
  | { kind: "demo"; n: string; title: string; text: string; src: string; poster: string; phone?: boolean }
  | { kind: "story"; src: string; title: string; caption?: string }
  | { kind: "map"; steps: { title: string; phone?: boolean; shots: { src: string; alt: string }[]; rules?: string[] }[]; stack: string[] }
  | { kind: "people"; groups: { count: number; label: string; result: string }[] }
  | { kind: "roadmap"; items: { when: string; title: string }[] }
  | { kind: "donut"; total: string; unit: string; items: { pct: number; label: string }[] }
  | { kind: "cards"; cols: 2 | 3 | 4; items: { icon: string; title: string; text?: string; no?: boolean }[] }
  | { kind: "versus"; sides: { title: string; ok: boolean; chat: { me?: boolean; text: string; source?: string }[] }[] }
  | { kind: "hotspots"; src: string; alt: string; spots: { x: number; y: number; name: string; goes: string }[]; caption: string }
  /** Screenshot slots. Drop a file at `public/<src>` and it replaces the placeholder on its own. */
  | { kind: "slots"; items: { src: string; label: string; ratio?: string }[]; caption?: string };

export type CaseSection = {
  /** URL-safe id, unique inside one case study. */
  id: string;
  /** Short name shown in the left scroll guide. */
  label: string;
  /** Heading on the page. Defaults to `label` (the first section has none, it shows the title). */
  title?: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** "experiment" is the rounded sheet with a split header, after kushbothra.com's playground. */
  layout?: "experiment";
  /** Shows "01 Problem" style markers above section headings. */
  numbered?: boolean;
  /** Big serif line above the cover, as on the reference. */
  headline?: string;
  /** Shown in the left panel. */
  date?: string;
  summary: string;
  tags: string[];
  /** Label and value pairs shown under the summary. */
  meta: [string, string][];
  /** `sound`: the video has a soundtrack, so it gets a "Play with sound" button. */
  cover: { image?: string; video?: string; poster?: string; sound?: boolean };
  sections: CaseSection[];
};

type Project = (typeof DATA.projects)[number];

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const placeholder = (what: string): Block => ({
  kind: "p",
  text: `Placeholder. Write ${what} here, in src/data/case-studies.tsx.`,
});

const scaffold = (): CaseSection[] => [
  { id: "overview", label: "Overview", blocks: [] },
  { id: "problem", label: "Problem", blocks: [placeholder("the problem you set out to solve")] },
  { id: "process", label: "Process", blocks: [placeholder("how you worked through it")] },
  { id: "outcome", label: "Outcome", blocks: [placeholder("what changed because of it")] },
  { id: "reflection", label: "Reflection", blocks: [placeholder("what you would do next")] },
];

/** Your edits go here, keyed by project slug (naya, gabaypoz, himmel, noot, camiguin-trip, latag). */
const CASE_OVERRIDES: Record<string, Partial<Pick<CaseStudy, "layout" | "headline" | "date" | "summary" | "tags" | "meta" | "numbered" | "cover" | "sections">>> = {
  naya: NAYA,
  gabaypoz: GABAYPOZ,
  himmel: HIMMEL,
  noot: NOOT,
  "camiguin-trip": CAMIGUIN,
  latag: LATAG,
};

const build = (p: Project): CaseStudy => {
  const slug = slugify(p.title);
  const o = CASE_OVERRIDES[slug] ?? {};
  const stack = "technologies" in p ? p.technologies : [];
  const meta: [string, string][] = [["Period", p.dates]];
  if (p.status) meta.push(["Event", p.status]);
  if (stack.length) meta.push(["Stack", stack.slice(0, 4).join(", ")]);
  return {
    slug,
    title: p.title,
    layout: o.layout,
    numbered: o.numbered,
    headline: o.headline,
    date: o.date,
    summary: o.summary ?? ("description" in p ? p.description : ""),
    tags: o.tags ?? stack.slice(0, 3),
    meta: o.meta ?? meta,
    cover: o.cover ?? { image: p.image || undefined, video: p.video || undefined },
    sections: o.sections ?? scaffold(),
  };
};

export const CASE_STUDIES: CaseStudy[] = DATA.projects.map(build);

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((s) => s.slug === slug);
