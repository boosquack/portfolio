import type { CaseStudy } from "@/data/case-studies";

/**
 * GabayPoz case study, text only by the owner's request (no interface screenshots).
 * Facts come from tpp.dataengineering.ph/project-gabaypoz (stages as of 8 May 2026).
 * The owner's own role is not stated there, so nothing here claims one.
 */
export const GABAYPOZ: Partial<Pick<CaseStudy, "headline" | "tags" | "meta" | "sections">> = {
  headline: "Helping students choose a college program that fits.",
  tags: ["Data", "Education", "Community"],
  meta: [
    ["Program", "The Puso Project, Data Engineering Pilipinas"],
    ["Community", "Pozorrubio, Pangasinan"],
    ["For", "Grade 11 and 12 students"],
    ["Timeline", "2026"],
  ],
  sections: [
    {
      id: "overview",
      label: "Overview",
      blocks: [
        {
          kind: "p",
          text: "GabayPoz is a data project for senior high school students in Pozorrubio. It sets out to connect each student with college programs that suit them, scholarships that can pay for them, and a plan for getting there. Data Engineering Pilipinas runs it under The Puso Project, with the SK Federation of Pozorrubio and Millennials PH Pangasinan.",
        },
      ],
    },
    {
      id: "problem",
      label: "Problem",
      title: "Choosing a course on advice that does not fit",
      blocks: [
        {
          kind: "p",
          text: "A lot of students settle on a program because someone pushed them to, or because of advice meant for everyone. The course and the student can end up badly matched.",
        },
        {
          kind: "p",
          text: "That costs more where money is tight. When a family has to stretch for tuition, the wrong degree is a real financial risk and not just a change of plans.",
        },
      ],
    },
    {
      id: "solution",
      label: "Solution",
      title: "What it is meant to do",
      blocks: [
        {
          kind: "leads",
          items: [
            { lead: "Match.", text: "Compare a student's skills, interests and limits with academic programs." },
            { lead: "Fund.", text: "Bring local, provincial and national scholarships into the same place." },
            { lead: "Plan.", text: "Give each student a roadmap, so the money spent on school leads where they want to go." },
          ],
        },
      ],
    },
    {
      id: "process",
      label: "Process",
      title: "Five stages, one team each",
      blocks: [
        {
          kind: "reflect",
          items: [
            { title: "Knowledge", text: "Define the problem, gather local context and agree on what useful guidance has to include." },
            { title: "Data collection", text: "Gather, organise and review source material, so the later teams work from the same base." },
            { title: "Data engineering and EDA", text: "Prepare the datasets and look for patterns the model and web teams can use." },
            { title: "Model development", text: "Design and test the model layer once the data and the way to evaluate it are ready." },
            { title: "Web development", text: "Build the public site where people can understand the project and reach what it produces." },
          ],
        },
      ],
    },
    {
      id: "status",
      label: "Status",
      title: "Where it stands",
      blocks: [
        { kind: "p", text: "The project page marks all five stages complete as of 8 May 2026." },
        {
          kind: "links",
          items: [{ label: "Project page", href: "https://tpp.dataengineering.ph/project-gabaypoz#timeline", note: "Timeline and team messages" }],
        },
      ],
    },
  ],
};
