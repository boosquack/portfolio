"use client";

import { useId, useState } from "react";
import { ABOUT_LISTS } from "@/data/about-page";

/** A white card of tabs over numbered rows. All panels share one cell, so the card keeps its height. */
export default function AboutLists() {
  const [open, setOpen] = useState(0);
  const uid = useId();

  return (
    <div className="ap-lists">
      <div className="ap-tabs" role="tablist" aria-label="About me">
        {ABOUT_LISTS.map((l, i) => (
          <button
            key={l.label}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={open === i}
            aria-controls={`${uid}-panel-${i}`}
            onClick={() => setOpen(i)}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className="ap-panels">
        {ABOUT_LISTS.map((l, i) => (
          <ol
            key={l.label}
            role="tabpanel"
            id={`${uid}-panel-${i}`}
            aria-labelledby={`${uid}-tab-${i}`}
            data-open={open === i}
          >
            {l.rows.map((r, n) => (
              <li key={r.text}>
                <span className="ap-num" aria-hidden="true">
                  {n + 1}
                </span>
                <span>{r.text}</span>
                {r.meta && <span className="ap-meta">{r.meta}</span>}
              </li>
            ))}
          </ol>
        ))}
      </div>
    </div>
  );
}
