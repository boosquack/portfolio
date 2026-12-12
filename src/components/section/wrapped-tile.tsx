"use client";

import { useEffect, useState } from "react";

const SRC = "/experiments/claude-code-wrapped.html";

/**
 * The embedded Wrapped story. It loads through `srcdoc` because next.config sends X-Frame-Options: DENY
 * for every route, and that protection should stay as it is.
 */
export default function WrappedTile() {
  const [html, setHtml] = useState<string>();

  useEffect(() => {
    const abort = new AbortController();
    fetch(SRC, { signal: abort.signal })
      .then((r) => (r.ok ? r.text() : undefined))
      .then(setHtml)
      .catch(() => {});
    return () => abort.abort();
  }, []);

  return <iframe className="pg-story" srcDoc={html} title="Claude Code Wrapped, larp edition: a parody with made-up numbers" />;
}
