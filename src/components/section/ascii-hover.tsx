"use client";

import { Bell, Building2, ChartColumn, PanelLeft, Plug, SlidersHorizontal, Trash2, Users } from "lucide-react";
import { useState } from "react";
import "./ascii-hover.css";

const ITEMS = [
  { label: "Workspace", Icon: Building2 },
  { label: "Scoring", Icon: ChartColumn },
  { label: "Members", Icon: Users },
  { label: "Integrations", Icon: Plug },
  { label: "Notifications", Icon: Bell },
  { label: "Preferences", Icon: SlidersHorizontal },
  { label: "Workspace Actions", Icon: Trash2 },
];

/**
 * A settings menu where the row under the pointer draws in four block characters (░▒▓█) from the right,
 * one after another, and lets them go from the faint end first, so moving down the list leaves a trail.
 * Pure CSS; React only holds which row is selected.
 */
export default function AsciiHover() {
  const [selected, setSelected] = useState("Scoring");

  return (
    <figure className="ah">
      <div className="ah-menu">
        <p className="ah-title">
          <PanelLeft aria-hidden="true" />
          Settings
        </p>
        <ul>
          {ITEMS.map(({ label, Icon }) => (
            <li key={label}>
              <button type="button" className="ah-row" aria-pressed={selected === label} onClick={() => setSelected(label)}>
                <Icon aria-hidden="true" />
                {label}
                <span className="ah-blocks" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>
        <strong>ASCII hover</strong>
        <span>Design by Teri Shim</span>
      </figcaption>
    </figure>
  );
}
