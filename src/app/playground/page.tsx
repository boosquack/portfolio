import PageRail from "@/components/section/page-rail";
import PlaygroundTiles from "@/components/section/playground-tiles";
import WorkBackdrop from "@/components/section/work-backdrop";
import type { Metadata } from "next";

const description = "Prototypes, screens, and things made for fun.";

export const metadata: Metadata = {
  title: "Playground",
  description,
  openGraph: { title: "Playground", description },
  twitter: { card: "summary_large_image", title: "Playground", description },
};

export default function PlaygroundPage() {
  return (
    <div className="wb" data-page>
      <WorkBackdrop />
      <PageRail current="Playground" />
      <div className="wb-column">
        <div className="wb-intro">
          <p className="wb-kicker">Playground</p>
          <h1>{description}</h1>
        </div>
        <PlaygroundTiles />
      </div>
    </div>
  );
}
