/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import { Check, X } from "lucide-react";
import { CASE_STUDIES, type Block, type CaseStudy } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import CaseClip from "./case-clip";
import CaseFilm from "./case-film";
import renderFigure from "./case-figures";
import { himmelSans, himmelScript, himmelSerif, plexMono, plexSans } from "./case-fonts";

const SPECIMEN_FONT: Record<string, string> = {
  sans: plexSans.className,
  mono: plexMono.className,
  "himmel-script": himmelScript.className,
  "himmel-serif": himmelSerif.className,
  "himmel-sans": himmelSans.className,
};

/** True when `public/<src>` exists, so a dropped-in screenshot replaces its placeholder by itself. */
const hasPublicFile = (src: string) => {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
};

function renderBlock(b: Block, i: number, blocks: Block[]) {
  switch (b.kind) {
    case "p":
      return (
        <p key={i} className="case-p">
          {b.text}
        </p>
      );
    case "h3":
      return (
        <h3 key={i} className="case-h3">
          {b.text}
        </h3>
      );
    case "list":
      return (
        <ul key={i} className="case-list">
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure key={i} className="case-figure">
          <img src={b.src} alt={b.alt} loading="lazy" />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case "clip":
      return <CaseClip key={i} src={b.src} poster={b.poster} label={b.label} />;
    case "pair":
      return (
        <div key={i} className="xp-pair">
          {b.items.map((m) => (
            <img key={m.src} src={m.src} alt={m.alt} loading="lazy" />
          ))}
        </div>
      );
    case "quote":
      return (
        <blockquote key={i} className="case-quote">
          <p>{b.text}</p>
          {b.by && <cite>{b.by}</cite>}
        </blockquote>
      );
    case "stats":
      return (
        <dl key={i} className="case-stats">
          {b.items.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      );
    case "leads":
      return (
        <div key={i} className="case-leads">
          {b.items.map((l, n) => (
            <p key={`${l.lead}-${n}`}>
              <strong>{l.lead}</strong> {l.text}
            </p>
          ))}
        </div>
      );
    case "sign":
      return (
        <p key={i} className="case-sign">
          {b.text}
        </p>
      );
    case "palette": {
      const bar = b.items.filter((c) => c.weight > 0);
      return (
        <div key={i} className="case-palette">
          <div
            className="case-bar"
            role="img"
            aria-label={`Colour proportions: ${bar.map((c) => `${c.name} ${c.weight}%`).join(", ")}`}
          >
            {bar.map((c) => (
              <span key={c.hex} style={{ flexGrow: c.weight, background: c.hex }} />
            ))}
          </div>
          <ul className="case-swatches">
            {b.items.map((c) => (
              <li key={c.name}>
                <span className="case-chip" style={{ background: c.hex }} aria-hidden />
                <span className="case-swatch-name">{c.name}</span>
                <span className="case-mono">{c.hex}</span>
                <span className="case-swatch-role">{c.role}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    case "specimen":
      return (
        <div key={i} className="case-specimens" data-count={b.items.length}>
          {b.items.map((s) => {
            // Handwriting is hard to read past a few words, so for the script face only the sample and name use it.
            const script = s.face === "himmel-script";
            const font = SPECIMEN_FONT[s.face];
            return (
            <div key={s.name} className={script ? undefined : font}>
              <p className={script ? `case-specimen-sample ${font}` : "case-specimen-sample"}>{s.sample}</p>
              <p className={script ? `case-specimen-name ${font}` : "case-specimen-name"}>{s.name}</p>
              <p className="case-specimen-meta">{s.weights}</p>
              <p className="case-specimen-meta">{s.role}</p>
            </div>
            );
          })}
        </div>
      );
    case "flow":
      return (
        <div key={i} className="case-flow">
          {b.lanes.map((lane) => (
            <div key={lane.name} className="case-lane">
              <p className="case-mono case-lane-name">{lane.name}</p>
              <ol>
                {lane.nodes.map((n, k) => (
                  <li key={`${n.label}-${k}`} data-tone={n.tone ?? "data"}>
                    <strong>{n.label}</strong>
                    {n.note && <span>{n.note}</span>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      );
    case "links":
      return (
        <ul key={i} className="case-links">
          {b.items.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <strong>{l.label}</strong>
                {l.note && <span>{l.note}</span>}
                <span aria-hidden className="case-links-arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
      );
    case "tension":
      return (
        <div key={i} className="case-tension">
          <table>
            <thead>
              <tr>
                {b.heads.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map(([x, y]) => (
                <tr key={x}>
                  <td>{x}</td>
                  <td>{y}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {b.note && <p>{b.note}</p>}
        </div>
      );
    case "journey":
      return (
        <ol key={i} className="case-journey">
          {b.items.map((s, n) => (
            <li key={s.title}>
              <span className="case-mono">Step {n + 1}</span>
              <strong>{s.title}</strong>
              <p>{s.text}</p>
              <div>
                <span className="case-mono">Pain point</span>
                <p>{s.pain}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "shift":
      return (
        <div key={i} className="case-shift">
          <div>
            <span className="case-mono">From</span>
            <strong>{b.from.title}</strong>
            <ul className="case-shift-chips">
              {b.from.chips.map((c) => (
                <li key={c}>
                  <s>{c}</s>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="case-mono">To</span>
            <strong>{b.to.title}</strong>
            <dl>
              {b.to.items.map((t) => (
                <div key={t.name}>
                  <dt>{t.name}</dt>
                  <dd>{t.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      );
    case "hmw":
      return (
        <p key={i} className="case-hmw">
          <strong>How might we</strong> {b.text}
        </p>
      );
    case "decision": {
      const n = blocks.slice(0, i + 1).filter((x) => x.kind === "decision").length;
      return (
        <header key={i} className="case-decision">
          <h3>
            Decision {n}: {b.title}
          </h3>
          <p>
            <span>{b.tag}</span>
            {b.note}
          </p>
        </header>
      );
    }
    case "stage":
      return (
        <div key={i} className="case-stage" data-final={b.final || undefined} data-phone={b.phone || undefined} data-bare={!b.image || undefined}>
          {b.image && <img src={b.image.src} alt={b.image.alt} loading="lazy" />}
          <div>
            <p className="case-stage-head">
              <strong>{b.label}</strong> <span>{b.note}</span>
            </p>
            <ul>
              {b.marks.map((m) => (
                <li key={m.text} data-ok={m.ok}>
                  {m.ok ? <Check aria-label="Worked:" /> : <X aria-label="Problem:" />}
                  <span>{m.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "reflect":
      return (
        <ol key={i} className="case-reflect">
          {b.items.map((r, n) => (
            <li key={r.title}>
              <span className="case-mono">{String(n + 1).padStart(2, "0")}</span>
              <div>
                <strong>{r.title}</strong>
                <p>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "slots":
      return (
        <figure key={i} className="case-slots" data-count={b.items.length}>
          <div>
            {b.items.map((s) =>
              hasPublicFile(s.src) ? (
                <img key={s.src} src={`/${s.src}`} alt={s.label} loading="lazy" style={{ aspectRatio: s.ratio }} />
              ) : (
                <div key={s.src} className="case-slot" style={{ aspectRatio: s.ratio }}>
                  <span className="case-mono">Screenshot</span>
                  <strong>{s.label}</strong>
                  <span className="case-mono">public/{s.src}</span>
                </div>
              ),
            )}
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    default:
      return renderFigure(b, i);
  }
}

/** Left panel on desktop (pinned while the page scrolls), a plain intro block on small screens. */
function Panel({ study }: { study: CaseStudy }) {
  return (
    <aside className="case-panel">
      {study.date && <p className="case-mono case-date">{study.date}</p>}
      <h1 className="case-title">{study.title}</h1>
      {study.summary && <p className="case-lede">{study.summary}</p>}
      {study.tags.length > 0 && (
        <ul className="case-tags" aria-label="Tags">
          {study.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      <dl className="case-meta">
        {study.meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function Cover({ study }: { study: CaseStudy }) {
  const { cover } = study;
  if (!cover.video && !cover.image) return null;
  return (
    <div className="case-cover">
      {cover.video && cover.sound ? (
        <CaseFilm src={cover.video} poster={cover.poster} label={`${study.title} pitch video`} />
      ) : cover.video ? (
        <video src={cover.video} muted loop autoPlay playsInline aria-label={`${study.title} demo`} />
      ) : (
        <img src={cover.image} alt={`${study.title} cover`} />
      )}
    </div>
  );
}

/** Experiment layout header: date, title, summary and folder tabs on the left, details on the right. */
function Head({ study }: { study: CaseStudy }) {
  return (
    <header className="xp-head">
      <div>
        {study.date && <p className="case-mono xp-date">{study.date}</p>}
        <h1 className="xp-title">{study.headline ?? study.title}</h1>
        <p className="xp-lede">{study.summary}</p>
        <ul className="xp-tabs" aria-label="Tags">
          {study.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <dl className="case-meta">
        {study.meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

/** Server-rendered body of a case study. Section ids match the left scroll guide. */
export default function CaseContent({ study }: { study: CaseStudy }) {
  const others = CASE_STUDIES.filter((s) => s.slug !== study.slug);
  const experiment = study.layout === "experiment";
  return (
    <article className={experiment ? "case-article xp" : "case-article"} data-slug={study.slug}>
      {experiment ? <Head study={study} /> : <Panel study={study} />}
      <div className="case-main">
        {!experiment && study.headline && <p className="case-headline">{study.headline}</p>}
        <Cover study={study} />
        {study.sections.map((s, i) => (
          <section key={s.id} id={`${study.slug}-${s.id}`} className="case-section">
            {i > 0 && study.numbered && (
              <p className="case-eyebrow">
                <span>{String(i).padStart(2, "0")}</span>
                {s.label}
              </p>
            )}
            {i > 0 && <h2 className="case-h2">{s.title ?? s.label}</h2>}
            {s.blocks.map(renderBlock)}
          </section>
        ))}

        {others.length > 0 && (
          <section className="case-more">
            <h2 className="case-h2">That&apos;s not all.</h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug}>
                  <a href={`/work/${o.slug}`}>
                    <span className="case-mono">{o.tags[0] ?? "Project"}</span>
                    <strong>{o.title}</strong>
                    <span>{o.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="case-talk">
          <h2 className="case-h2">Let&apos;s talk.</h2>
          <p className="case-p">Hiring for a product engineer or a design lead? I would like to hear about it.</p>
          <a className="case-button" href={`mailto:${DATA.contact.email}`}>
            Email me
          </a>
        </section>
      </div>
    </article>
  );
}
