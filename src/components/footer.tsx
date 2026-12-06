import Link from "next/link";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import PixelGrass from "@/components/pixel-grass";

const siteLinks = [
  { href: "/", label: "Work" },
  { href: "/fun", label: "Fun" },
  { href: "/about", label: "About Me" },
  { href: DATA.resumeUrl, label: "Resume", external: true },
];

const [first, ...rest] = DATA.name.split(" ");

/** Footer, layout follows the reference: signature name + social pills, site links beside, pixel grass hill underneath. */
export default function Footer() {
  const socials = [
    ...Object.values(DATA.contact.social)
      .filter((s) => s.navbar)
      .map((s) => ({ label: s.name, href: s.url, Icon: s.icon, external: true })),
    { label: "Email", href: `mailto:${DATA.contact.email}`, Icon: Icons.email, external: false },
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
      <div className="site-footer-words">
        <div className="site-footer-left">
          <h2 className="site-footer-signature">
            {first}
            <br />
            {rest.join(" ")}
          </h2>
          <ul className="site-footer-socials">
            {socials.map(({ label, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  className="site-footer-pill"
                  data-cursor="Visit"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="site-footer-site" aria-label="Footer">
          <ul>
            {siteLinks.map((l) => (
              <li key={l.label}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                ) : (
                  <Link href={l.href}>{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
      </div>
      <PixelGrass>
        <p className="site-footer-credit">Designed + coded by {DATA.name}</p>
      </PixelGrass>
    </footer>
  );
}
