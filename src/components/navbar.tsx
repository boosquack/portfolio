"use client";

import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string; external?: boolean };

const navItems: NavItem[] = [
  { href: "/", label: "Work" },
  { href: "/fun", label: "Fun" },
  { href: "/about", label: "About Me" },
  { href: DATA.resumeUrl, label: "Resume", external: true },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

// Desktop: floating pill (home mark + links) on the left, black CTA on the right.
function DesktopNav() {
  const pathname = usePathname();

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

function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-sm border-t border-border">
      <div className="flex items-center justify-between h-14 px-5">
        <Link href="/" className="text-sm font-medium text-foreground">
          {DATA.name.split(" ")[0]}
        </Link>
        <div className="flex items-center gap-4">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <>
      <DesktopNav />
      <MobileNav />
    </>
  );
}
