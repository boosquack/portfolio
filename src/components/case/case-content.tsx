/* eslint-disable @next/next/no-img-element */
import type { Block, CaseStudy } from "@/data/case-studies";

function renderBlock(b: Block, i: number) {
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
  }
}

function Header({ study }: { study: CaseStudy }) {
  const { cover } = study;
  return (
    <header className="case-head">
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
      {(cover.video || cover.image) && (
        <div className="case-cover">
          {cover.video ? (
            <video src={cover.video} muted loop autoPlay playsInline aria-label={`${study.title} demo`} />
          ) : (
            <img src={cover.image} alt={`${study.title} cover`} />
          )}
        </div>
      )}
    </header>
  );
}

/** Server-rendered body of a case study. Section ids match the left scroll guide. */
export default function CaseContent({ study }: { study: CaseStudy }) {
  return (
    <article className="case-article">
      {study.sections.map((s, i) => (
        <section key={s.id} id={`${study.slug}-${s.id}`} className="case-section">
          {i === 0 && <Header study={study} />}
          {i > 0 && <h2 className="case-h2">{s.title ?? s.label}</h2>}
          {s.blocks.map(renderBlock)}
        </section>
      ))}
    </article>
  );
}
