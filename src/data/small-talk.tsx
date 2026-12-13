import { DATA } from "@/data/resume";

/**
 * Questions and answers for the "Small talk" block at the end of the home page.
 * Edit freely: each answer is a list of paragraphs, and a paragraph can contain links.
 * The first drafts below only use facts already in src/data/resume.tsx.
 */
export type SmallTalkItem = { q: string; a: React.ReactNode[] };

const naya = DATA.projects.find((p) => p.title === "Naya");
const edu = DATA.education[0];

export const SMALL_TALK: SmallTalkItem[] = [
  {
    q: "What do you do?",
    a: [`I'm ${DATA.description}`],
  },
  {
    q: "What are you working on right now?",
    a: [
      naya
        ? `Naya, a maternal health ecosystem that connects mothers to their care from pregnancy to postpartum, currently in beta. I also volunteer with Data Engineering Pilipinas on Gabaypoz, a data project that helps students in Pozorrubio find fitting college programs.`
        : "Always something small and useful.",
    ],
  },
  {
    q: "Where are you based?",
    a: [`In the ${DATA.location}.`],
  },
  {
    q: "What are you studying?",
    a: [`${edu.degree} at ${edu.school}, ${edu.start} to ${edu.end}.`],
  },
  {
    q: "How can I get in touch?",
    a: [
      <>
        Email{" "}
        <a href={`mailto:${DATA.contact.email}`} data-cursor="Email">
          {DATA.contact.email}
        </a>
        , or find me on{" "}
        <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
          LinkedIn
        </a>{" "}
        and{" "}
        <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit">
          GitHub
        </a>
        .
      </>,
    ],
  },
];
