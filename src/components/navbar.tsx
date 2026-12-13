"use client";

import MobileNav from "@/components/mobile-nav";
import { DATA } from "@/data/resume";
import { finishPageWipe, wipeClick } from "@/lib/page-wipe";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

type NavItem = { href: string; label: string; external?: boolean };

const navItems: NavItem[] = [
  { href: "/", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
  { href: DATA.resumeUrl, label: "Resume", external: true },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

// Desktop: floating pill (home mark + links) on the left, black CTA on the right.
function DesktopNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <header className="site-header">
      <div className="site-header-pill">
        <Link href="/" className="site-header-home" aria-label="Home" data-cursor="Home">
          <span className="site-header-mark" aria-hidden="true" />
        </Link>
        <nav className="site-nav">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                data-cursor="Open"
                onClick={(e) => wipeClick(e, pathname, item.href, router.push)}
                className={cn(isActive(pathname, item.href) && "site-nav-active")}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>

      <a href={`mailto:${DATA.contact.email}`} className="site-header-cta" data-cursor="Email">
        <span className="cta-pill">Get in touch</span>
        <span className="cta-pill cta-round" aria-hidden="true">
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
        </span>
      </a>
    </header>
  );
}

export default function Navbar() {
  // the navbar stays mounted across routes, so it tells the page wipe when the next one has rendered
  const pathname = usePathname();
  useEffect(() => finishPageWipe(pathname), [pathname]);

  return (
    <>
      <DesktopNav />
      <MobileNav />
    </>
  );
}
