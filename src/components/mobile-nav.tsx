"use client";

import { DATA } from "@/data/resume";
import { wipeClick } from "@/lib/page-wipe";
import { Asterisk, FileText, Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./mobile-nav.css";

const PAGES = [
  { href: "/#projects", label: "Work", match: (p: string) => p === "/" || p.startsWith("/work") },
  { href: "/playground", label: "Playground", match: (p: string) => p.startsWith("/playground") },
  { href: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
];

/**
 * Below the sidebar breakpoint (after terishim.com): a pill at the top that names the current page and opens
 * a card with the pages and the contacts.
 */
export default function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // moving to another page closes it
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = PAGES.find((p) => p.match(pathname));
  const { GitHub, LinkedIn } = DATA.contact.social;
  const contacts = [
    { label: DATA.contact.email, href: `mailto:${DATA.contact.email}`, Icon: Mail, external: false },
    { label: "Resume", href: DATA.resumeUrl, Icon: FileText, external: true },
    { label: GitHub.name, href: GitHub.url, Icon: GitHub.icon, external: true },
    { label: LinkedIn.name, href: LinkedIn.url, Icon: LinkedIn.icon, external: true },
  ];

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const Burger = open ? X : Menu;

  return (
    <nav className="mn" aria-label="Sections" ref={ref} data-open={open || undefined}>
      <button
        ref={trigger}
        type="button"
        className="mn-trigger"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <Burger className="mn-burger" aria-hidden="true" />
        <span>{current?.label ?? "Menu"}</span>
      </button>

      <div className="mn-panel" id="site-menu" hidden={!open}>
        <ul className="mn-pages">
          {PAGES.map((p) => (
            <li key={p.label}>
              <Link
                href={p.href}
                aria-current={p === current ? "page" : undefined}
                onClick={(e) => {
                  setOpenOn(null);
                  wipeClick(e, pathname, p.href, router.push);
                }}
              >
                <Asterisk className="mn-mark" aria-hidden="true" />
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mn-contact">
          <p>Get in touch.</p>
          <ul>
            {contacts.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a href={href} onClick={() => setOpenOn(null)} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon className="mn-icon" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
