import AboutLists from "@/components/section/about-lists";
import AboutRail from "@/components/section/about-rail";
import PageRail from "@/components/section/page-rail";
import { ABOUT_LEAD, ABOUT_STORY_TEXT } from "@/data/about-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="wb" data-page>
      <PageRail current="About" />
      <div className="wb-column">
        <div className="ap">
          <p className="wb-kicker">About</p>
          <h1 className="ap-lead">
            {ABOUT_LEAD.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </h1>
          <AboutRail />
          <p className="ap-text">
            {ABOUT_STORY_TEXT.body} <em>{ABOUT_STORY_TEXT.turn}</em> {ABOUT_STORY_TEXT.close}
            {" "}
            <em>{ABOUT_STORY_TEXT.punch}</em>
          </p>
          <AboutLists />
        </div>
      </div>
    </div>
  );
}
