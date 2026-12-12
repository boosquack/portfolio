import CaseContent from "@/components/case/case-content";
import CaseSheet from "@/components/case/case-sheet";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  return study ? { title: study.title, description: study.summary } : {};
}

/** Soft navigation from the home covers: the same case study, played over the live home page. */
export default async function Page({ params }: Props) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const sections = study.sections.map((s) => ({ anchor: `${study.slug}-${s.id}`, label: s.label }));
  return (
    <CaseSheet intercepted sections={sections} label={study.headline && study.layout ? study.headline : study.title} layout={study.layout}>
      <CaseContent study={study} />
    </CaseSheet>
  );
}
