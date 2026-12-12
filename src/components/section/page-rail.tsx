import { DATA } from "@/data/resume";
import { FileText, Mail } from "lucide-react";
import RailNav, { type RailPage } from "./rail-nav";

/** The sidebar shared by Work (home), Playground and About: pages on top, contacts at the bottom. */
export default function PageRail({ current }: { current: RailPage }) {
  const { GitHub, LinkedIn } = DATA.contact.social;
  const contacts = [
    { label: DATA.contact.email, href: `mailto:${DATA.contact.email}`, Icon: Mail, external: false },
    { label: "Resume", href: DATA.resumeUrl, Icon: FileText, external: true },
    { label: GitHub.name, href: GitHub.url, Icon: GitHub.icon, external: true },
    { label: LinkedIn.name, href: LinkedIn.url, Icon: LinkedIn.icon, external: true },
  ];

  return (
    <aside className="wb-rail">
      <RailNav current={current} />
      <div className="wb-contact">
        <p>Get in touch.</p>
        <ul>
          {contacts.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <Icon className="wb-icon" aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
