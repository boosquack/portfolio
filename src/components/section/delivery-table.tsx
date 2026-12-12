"use client";

import { OWNERS, PRIORITIES, STATUSES, TABS, type Row } from "@/data/delivery-table";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./delivery-table.css";

const PER_PAGE = 7;
const slug = (s: string) => s.toLowerCase().replace(" ", "-");

/** A multi-select filter: the button turns blue while anything is ticked. */
function Filter({ label, options, picked, onToggle }: { label: string; options: readonly string[]; picked: string[]; onToggle: (o: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="dt-filter" ref={ref}>
      <button type="button" className="dt-select" data-active={picked.length > 0} aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
        <ChevronsUpDown aria-hidden="true" />
      </button>
      {open && (
        <div className="dt-menu">
          {options.map((o) => (
            <label key={o}>
              <Box checked={picked.includes(o)} onChange={() => onToggle(o)} />
              {o}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

function Box({ checked, onChange, label }: { checked: boolean; onChange: () => void; label?: string }) {
  return (
    <span className="dt-box">
      <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} />
      <Check aria-hidden="true" />
    </span>
  );
}

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

/** First, last and the pages beside the current one, with a gap mark between. */
function pageList(page: number, last: number) {
  const keep = [...new Set([1, page - 1, page, page + 1, last])].filter((n) => n >= 1 && n <= last).sort((a, b) => a - b);
  return keep.flatMap((n, i) => (i && n - keep[i - 1] > 1 ? ["…", n] : [n]));
}

/** Delivery tracking table: tabs, search, filters, selection and pages. Hovering a row fades the rest. */
export default function DeliveryTable() {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string[]>([]);
  const [priority, setPriority] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const { noun, rows, label } = TABS[tab];
  const q = query.trim().toLowerCase();
  const found = rows.filter(
    (r: Row) =>
      (!q || `${r.name} ${r.owner}`.toLowerCase().includes(q)) &&
      (!status.length || status.includes(r.status)) &&
      (!priority.length || priority.includes(r.priority)),
  );
  const last = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const current = Math.min(page, last);
  const shown = found.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const allShown = shown.length > 0 && shown.every((r) => selected.includes(r.id));
  const chosen = found.filter((r) => selected.includes(r.id)).length;

  const selectAll = () => {
    const ids = shown.map((r) => r.id);
    setSelected(allShown ? selected.filter((id) => !ids.includes(id)) : [...new Set([...selected, ...ids])]);
  };

  return (
    <figure className="dt">
      <div className="dt-card">
        <div className="dt-tabs" role="tablist">
          {TABS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => {
                setTab(i);
                setPage(1);
              }}
            >
              {t.label}
              <span>{t.rows.length}</span>
            </button>
          ))}
        </div>

        <div className="dt-tools">
          <label className="dt-search">
            <Search aria-hidden="true" />
            <input
              type="search"
              value={query}
              placeholder={`Search ${label.toLowerCase()}`}
              aria-label={`Search ${label.toLowerCase()}`}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </label>
          <Filter label="Status" options={STATUSES} picked={status} onToggle={(o) => { setStatus(toggle(status, o)); setPage(1); }} />
          <Filter label="Priority" options={PRIORITIES} picked={priority} onToggle={(o) => { setPriority(toggle(priority, o)); setPage(1); }} />
        </div>

        <table>
          <thead>
            <tr>
              <th className="dt-check"><Box checked={allShown} onChange={selectAll} label="Select all rows on this page" /></th>
              <th className="dt-name">{noun}</th>
              <th className="dt-status">Status</th>
              <th className="dt-progress">Progress</th>
              <th className="dt-due">Due</th>
              <th className="dt-priority">Priority</th>
              <th className="dt-trend">Trend</th>
              <th className="dt-owner">Owner</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                <td className="dt-check"><Box checked={selected.includes(r.id)} onChange={() => setSelected(toggle(selected, r.id))} label={`Select ${r.name}`} /></td>
                <td className="dt-name">
                  <span className="dt-avatar" data-who={OWNERS.indexOf(r.owner)} aria-hidden="true">{r.owner[0]}</span>
                  <span>{r.name}</span>
                </td>
                <td className="dt-status"><span className="dt-pill" data-tone={slug(r.status)}>{r.status}</span></td>
                <td className="dt-progress">
                  <span className="dt-bar" data-tone={slug(r.status)} aria-hidden="true"><i style={{ width: `${r.progress}%` }} /></span>
                  {r.progress}%
                </td>
                <td className="dt-due">{r.due}</td>
                <td className="dt-priority"><span className="dt-pill" data-tone={slug(r.priority)}>{r.priority}</span></td>
                <td className="dt-trend" data-down={r.trend < 0}>{r.trend > 0 ? "+" : ""}{r.trend}%</td>
                <td className="dt-owner">{r.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p className="dt-empty">No rows match the current filters.</p>}

        <div className="dt-foot">
          <p aria-live="polite">{chosen} of {found.length} selected · Page {current} of {last}</p>
          <nav aria-label="Table pages">
            <button type="button" disabled={current === 1} onClick={() => setPage(current - 1)}>Prev</button>
            {pageList(current, last).map((n, i) =>
              typeof n === "number" ? (
                <button key={n} type="button" aria-current={n === current ? "page" : undefined} onClick={() => setPage(n)}>{n}</button>
              ) : (
                <span key={`gap${i}`}>{n}</span>
              ),
            )}
            <button type="button" disabled={current === last} onClick={() => setPage(current + 1)}>Next</button>
          </nav>
        </div>
      </div>
      <figcaption>
        <strong>Delivery tracking CRM</strong>
        A table built for readability: hover a row and the others step back.
        <small>Sample data, recreated from a reference clip.</small>
      </figcaption>
    </figure>
  );
}
