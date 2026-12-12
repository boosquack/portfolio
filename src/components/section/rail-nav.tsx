"use client";

import { Asterisk } from "lucide-react";
import { wipeClick, wipeTo } from "@/lib/page-wipe";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/** The pages in sidebar order. `path` is what the address bar shows, `href` is where the link goes. */
const PAGES = [
  { path: "/", href: "/#projects", label: "Work" },
  { path: "/playground", href: "/playground", label: "Playground" },
  { path: "/about", href: "/about", label: "About" },
] as const;

export type RailPage = (typeof PAGES)[number]["label"];

/**
 * Page links plus the "Browse sections" hint (from terishim.com): the up and down arrow keys step through the
 * pages and wrap at the ends. Desktop only. On the home page it waits until the sidebar is on screen
 * (<html data-rail>), so the arrows still scroll the landing.
 */
export default function RailNav({ current }: { current: RailPage }) {
  const pathname = usePathname();
  const router = useRouter();
  const [pressed, setPressed] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const by = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (!by || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (!matchMedia("(min-width: 1024px)").matches) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable=true]")) return;
      const root = document.documentElement;
      if (root.hasAttribute("data-case") || (pathname === "/" && !root.hasAttribute("data-rail"))) return;
      const at = PAGES.findIndex((p) => p.path === pathname);
      if (at < 0) return;

      e.preventDefault();
      setPressed(by > 0 ? "down" : "up");
      if (!e.repeat) {
        const next = PAGES[(at + by + PAGES.length) % PAGES.length].href;
        wipeTo(() => router.push(next));
      }
    };
    const onUp = () => setPressed(null);

    addEventListener("keydown", onDown);
    addEventListener("keyup", onUp);
    return () => {
      removeEventListener("keydown", onDown);
      removeEventListener("keyup", onUp);
    };
  }, [pathname, router]);

  return (
    <nav aria-label="Pages">
      <ul>
        {PAGES.map((p) => (
          <li key={p.label}>
            <Link
              href={p.href}
              aria-current={p.label === current ? "page" : undefined}
              onClick={(e) => wipeClick(e, pathname, p.href, router.push)}
            >
              {p.label === current && <Asterisk className="wb-mark" aria-hidden="true" />}
              <span className="wb-label">{p.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="wb-hint" aria-hidden="true">
        <span className="wb-keys">
          <kbd data-pressed={pressed === "up" || undefined}>↑</kbd>
          <kbd data-pressed={pressed === "down" || undefined}>↓</kbd>
        </span>
        <span>Browse sections</span>
      </p>
    </nav>
  );
}
