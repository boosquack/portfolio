import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

/** Experience block, styled after the reference site's "screen" sections. */
export default function ExperienceSection() {
  return (
    <div className="screen-block">
      <header className="screen-head">
        <h2 className="screen-title">Experience</h2>
        <div className="screen-aside">
          <p>Where I&apos;ve been building lately, from AI backends to data models.</p>
          <a
            href={DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-link"
            data-cursor="Open"
          >
            <span className="cta-pill">Resume</span>
            <span className="cta-pill cta-round" aria-hidden="true">
              <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
            </span>
          </a>
        </div>
      </header>

      <ul className="exp-rail">
        {DATA.work.map((job) => (
          <li key={job.company} className="exp-card">
            <span className="exp-year">{job.start.match(/\d{4}/)?.[0] ?? job.start}</span>
            <span className="exp-body">
              <span className="exp-company">{job.company}</span>
              <span className="exp-role">{job.title}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
