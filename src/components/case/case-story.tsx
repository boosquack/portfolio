"use client";

import { useEffect, useState } from "react";

/**
 * A tap-through story embedded in a case study, same setup as the playground's Wrapped tile: it loads through
 * `srcdoc` because next.config sends X-Frame-Options: DENY for every route, and that protection should stay.
 */
export default function CaseStory({ src, title, caption }: { src: string; title: string; caption?: string }) {
  const [html, setHtml] = useState<string>();

  useEffect(() => {
    const abort = new AbortController();
    fetch(src, { signal: abort.signal })
      .then((r) => (r.ok ? r.text() : undefined))
      .then(setHtml)
      .catch(() => {});
    return () => abort.abort();
  }, [src]);

  return (
    <figure className="fig fig-story">
      <iframe srcDoc={html} title={title} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
