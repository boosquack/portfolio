import { DATA } from "@/data/resume";

/** Copy for /about, which follows terishim.com/about: a large intro, a photo rail, a paragraph, then lists. */
export const ABOUT_LEAD = [
  "My name is Josh Alvarez. I started in Nutrition and Dietetics at PUP in Manila, then switched to computer science and came back home to General Santos.",
  "Currently, I’m studying computer science at STI College, building where design and engineering meet.",
];

export const ABOUT_PHOTOS = [
  { src: "/events/psc-team.jpg", caption: "With the team at PH Startup Week 2026." },
  { src: "/events/best-thesis.jpg", caption: "Best Thesis, 1st place for Naya at STI General Santos." },
  { src: "/events/thesis-defense.jpg", caption: "Defending Naya with the team." },
  { src: "/events/byteforward.jpg", caption: "ByteForward 2025, a top 10 team in the Mindanao leg." },
  { src: "/events/csta-president.jpg", caption: "Leading the computer science student org at STI." },
  { src: "/events/propestate.jpg", caption: "Top 2 at PropTech Davao HackState." },
];

/** The story under the photos. It builds to the last lines; `turn` and `punch` are set in italics. */
export const ABOUT_STORY_TEXT = {
  body: "I really love making things. It started in high school, laying out pages as the layout artist for our online publication. Then I learned to edit photos and videos, and somewhere between all those drafts I found my creative side. I fell in love with design, and later with building on top of the art I made, until it became something people could use. Now that is how I try to help people on the ground, with Naya for mothers and GabayPoz for students.",
  turn: "Design",
  close: "got me started.",
  punch: "Building for people is where it all clicked.",
};

export type AboutRow = { text: string; meta?: string };

const year = (s: string) => s.match(/\d{4}/)?.[0] ?? "";

export const ABOUT_LISTS: { label: string; rows: AboutRow[] }[] = [
  {
    label: "In my free time I",
    rows: [
      { text: "build and lead tech communities on campus" },
      { text: "debate" },
      { text: "hike" },
      { text: "volunteer" },
    ],
  },
  { label: "Experience", rows: DATA.work.map((j) => ({ text: `${j.title}, ${j.company}`, meta: j.start })) },
  { label: "Hackathons", rows: DATA.hackathons.map((h) => ({ text: h.title, meta: year(h.dates) })) },
  {
    label: "Education",
    rows: DATA.education.map((e) => ({ text: `${e.degree}, ${e.school}`, meta: `${e.start}-${e.end}` })),
  },
];
