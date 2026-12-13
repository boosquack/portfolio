/**
 * Content for the home page's About block (src/components/section/about-section.tsx), which follows
 * kushbothra.com's #about: three tabs (Bio, Story, Work), a headline whose two key words swap, and a
 * collage of tiles drifting up one column and down the other.
 *
 * This is draft copy written from what is already on the site and in the notes: edit freely. Every tile
 * caption should stay something that is true; add real photos to /public and list them in COLLAGE.
 */

/** The headline: "Building at the intersection of {first} and {second}." Each word has a look, like a design tool
 *  or devtools overlay: select (blue frame), keys (green keyframe bar), redline (red measure), inspect (devtools
 *  tag), diff (green added line), pixel (dithered shadow). */
export const ABOUT_WORDS = {
  first: [
    { text: "design", look: "select" },
    { text: "product", look: "keys" },
    { text: "branding", look: "redline" },
  ],
  second: [
    { text: "technology", look: "inspect" },
    { text: "code", look: "diff" },
    { text: "AI", look: "pixel" },
  ],
} as const;

export const ABOUT_BIO =
  "I'm a computer science student in General Santos City, building where design and engineering meet. Right now that means Naya, a maternal health ecosystem I design and build, and Project GabayPoz, a community system that helps students find programs and funding.";

export const ABOUT_STORY = {
  starter: "From nutrition to code",
  paragraphs: [
    "I started in Nutrition and Dietetics at PUP in Manila, then switched to computer science and came back home to General Santos. Since then I have been building the products I care about, from a maternal health ecosystem to a community system for students.",
    "Along the way I have competed in hackathons, interned in data and AI, and led the computer science student org at STI.",
  ],
  /** Tilted prints on the board beside the text. */
  pics: [
    { src: "/naya-cover.jpg", alt: "Naya", sticky: "Naya, beta", tone: "pink", position: "left" },
    { src: "/gabaypoz-cover.png", alt: "Project GabayPoz", sticky: "GabayPoz, 2026", tone: "blue", position: "right" },
  ],
} as const;

export type CollageTile = {
  /** Short name; the chip shows it on hover. */
  name: string;
  /** The year or status shown on the chip at all times. */
  when: string;
  /** One line that opens under the chip on hover. */
  note: string;
  image?: string;
  video?: string;
  shape: "wide" | "tall" | "square";
  /** Soft background while the picture loads. */
  tone: string;
};

/** Two columns that drift in opposite directions. */
export const COLLAGE: [CollageTile[], CollageTile[]] = [
  [
    {
      name: "Best Thesis",
      when: "1st place",
      note: "Naya, at the 5th College Fair and Symposium, STI General Santos.",
      image: "/events/best-thesis.jpg",
      shape: "wide",
      tone: "#e8c63a",
    },
    {
      name: "Enactus",
      when: "Oct 2026",
      note: "Took Naya to the Enactus Philippines nationals.",
      image: "/events/enactus.jpg",
      shape: "tall",
      tone: "#e9c98f",
    },
    {
      name: "Himmel",
      when: "AppCon 2026",
      note: "A consent-based family memory archive for OFW families.",
      image: "/himmel-cover.png",
      shape: "tall",
      tone: "#f3ece1",
    },
    {
      name: "PSC XI",
      when: "Team",
      note: "With the team at PH Startup Week 2026.",
      image: "/events/psc-team.jpg",
      shape: "wide",
      tone: "#27348b",
    },
    {
      name: "CSTA",
      when: "President",
      note: "Leading the computer science student org at STI.",
      image: "/events/csta-president.jpg",
      shape: "wide",
      tone: "#2a2a30",
    },
    {
      name: "PropEstate",
      when: "2025",
      note: "Top 2 at PropTech Davao HackState.",
      image: "/events/propestate.jpg",
      shape: "wide",
      tone: "#bcd8f0",
    },
  ],
  [
    {
      name: "Shoot",
      when: "Scenery",
      note: "Off duty, out in the open.",
      image: "/events/shoot.jpg",
      shape: "tall",
      tone: "#c9d3a0",
    },
    {
      name: "PSC XI",
      when: "Nov 2026",
      note: "1st runner up, Philippine Startup Challenge national finals.",
      image: "/events/psc-trophy.jpg",
      shape: "square",
      tone: "#2b3150",
    },
    {
      name: "ByteForward",
      when: "2025",
      note: "Top 10 team in the Mindanao leg.",
      image: "/events/byteforward.jpg",
      shape: "wide",
      tone: "#e4ddd2",
    },
    {
      name: "Thesis",
      when: "Defense",
      note: "Defending Naya with the team.",
      image: "/events/thesis-defense.jpg",
      shape: "wide",
      tone: "#cdd6ea",
    },
    {
      name: "AppCon",
      when: "2026",
      note: "Team-03 placed 2nd overall with Himmel, with the top Product score.",
      image: "/events/appcon.jpg",
      shape: "tall",
      tone: "#3a1f7a",
    },
    {
      name: "GoHealthy",
      when: "Davao",
      note: "Go Healthy with Taiwan, SCALE NCR. First place with Naya.",
      image: "/events/gohealthy-davao.jpg",
      shape: "square",
      tone: "#e6e6e6",
    },
    {
      name: "Debate",
      when: "2025",
      note: "Speaking as Government Whip at a school debate.",
      image: "/events/debate.jpg",
      shape: "square",
      tone: "#e6e9ea",
    },
  ],
];

/** The dashed tile at the end of each loop. */
export const COLLAGE_NEXT = {
  label: "Could be the next",
  note: "Your product team. Give me a good problem and I will build it.",
  cta: "Let's work",
};
