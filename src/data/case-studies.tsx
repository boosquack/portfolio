import { DATA } from "@/data/resume";
import { NAYA } from "@/data/case-naya";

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

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "image"; src: string; alt: string; caption?: string }
  | { kind: "quote"; text: string; by?: string }
  | { kind: "stats"; items: { value: string; label: string }[] }
  /** Bold lead-in lines: a short label, then the sentence it introduces. */
  | { kind: "leads"; items: { lead: string; text: string }[] }
  /** Italic closing line. */
  | { kind: "sign"; text: string }
  /** Proportion bar plus legend. `weight` is the rough share of the screen (0 = legend only). */
  | { kind: "palette"; items: { name: string; hex: string; role: string; weight: number }[] }
  /** Type specimen cards, rendered in the real fonts. */
  | { kind: "specimen"; items: { face: "sans" | "mono"; name: string; weights: string; role: string; sample: string }[] }
  /** Diagram built in markup. One row per lane, nodes joined by arrows. */
  | { kind: "flow"; lanes: { name: string; nodes: { label: string; note?: string; tone?: "rule" | "model" | "human" | "data" }[] }[] }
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
  /** Big serif line above the cover, as on the reference. */
  headline?: string;
  /** Shown in the left panel. */
  date?: string;
  summary: string;
  tags: string[];
  /** Label and value pairs shown under the summary. */
  meta: [string, string][];
  cover: { image?: string; video?: string };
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

/** Your edits go here, keyed by project slug (naya, gabaypoz, atuna, co-chain). */
const CASE_OVERRIDES: Record<string, Partial<Pick<CaseStudy, "headline" | "date" | "summary" | "tags" | "meta" | "sections">>> = {
  naya: NAYA,
  gabaypoz: {},
  atuna: {},
  "co-chain": {},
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
    headline: o.headline,
    date: o.date,
    summary: o.summary ?? ("description" in p ? p.description : ""),
    tags: o.tags ?? stack.slice(0, 3),
    meta: o.meta ?? meta,
    cover: { image: p.image || undefined, video: p.video || undefined },
    sections: o.sections ?? scaffold(),
  };
};

export const CASE_STUDIES: CaseStudy[] = DATA.projects.map(build);

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((s) => s.slug === slug);
