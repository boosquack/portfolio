"use client";

import { SMALL_TALK } from "@/data/small-talk";
import { DATA } from "@/data/resume";
import { Plus } from "lucide-react";
import { useState } from "react";

function Item({ q, a, id }: { q: string; a: React.ReactNode[]; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="talk-item">
      <button
        type="button"
        className="talk-row"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        data-cursor={open ? "Close" : "Open"}
      >
        <span>{q}</span>
        <Plus className="talk-sign h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div className="talk-answer-wrap" data-open={open} inert={!open}>
        <div className="talk-answer">
          <div id={id} className="talk-answer-inner">
            {a.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

/**
 * Closing "Small talk" block (follows andreas.vision): a big title with a short
 * note on the left, a stack of short questions that open in place on the right.
 */
export default function SmallTalkSection() {
  return (
    <div className="talk-block">
      <div className="talk-side">
        <h2 className="screen-title" id="small-talk-title">
          Small talk
        </h2>
        <p className="talk-dek">
          The short answers are here. For anything else, <a href={`mailto:${DATA.contact.email}`}>send me a note</a>.
        </p>
      </div>
      <ul className="talk-list" aria-labelledby="small-talk-title">
        {SMALL_TALK.map((item, i) => (
          // a fixed id (not useId): the ids useId makes differ between server and client under BlurFade
          <Item key={item.q} id={`talk-answer-${i}`} {...item} />
        ))}
      </ul>
    </div>
  );
}
