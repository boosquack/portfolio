import type { CaseStudy } from "@/data/case-studies";

/** Claim only the design and front end work and what the demo shows. The suggestion logic and the Groq call came with the project latag started from. */
export const LATAG: Partial<Pick<CaseStudy, "layout" | "headline" | "date" | "summary" | "tags" | "meta" | "cover" | "sections">> = {
  layout: "experiment",
  headline: "latag: AI that asks first",
  cover: { image: "/thumbs/latag.jpg" },
  date: "Dec 2026",
  summary:
    "latag is a task manager for small teams. As you write a task, a language model proposes a clearer title, a description and a priority, and nothing changes until you accept it.",
  tags: ["Individual project", "Web app", "AI"],
  meta: [
    ["Role", "Product design, front end"],
    ["Timeline", "Dec 2026"],
    ["Team", "Solo"],
    ["Stack", "Next.js, Express, Groq"],
  ],
  sections: [
    { id: "overview", label: "Overview", blocks: [] },
    {
      id: "suggest",
      label: "The AI",
      title: "Suggestions that ask first",
      blocks: [
        {
          kind: "p",
          text: "A good task title is dull to write, so latag offers help. As you type, a language model proposes a clearer title, a short description and a priority. Your own words stay in place until you say otherwise.",
        },
        {
          kind: "clip",
          src: "/latag/clip-suggest.mp4",
          poster: "/latag/suggestion.jpg",
          label: "latag: typing a task, accepting the suggestion, creating it. The suggestion text comes from a stand-in service in this demo",
        },
        {
          kind: "flow",
          lanes: [
            {
              name: "You",
              nodes: [
                { label: "Type a task", tone: "human" },
                { label: "Pause", note: "under a second", tone: "human" },
                { label: "Accept or keep mine", note: "one field at a time", tone: "human" },
              ],
            },
            {
              name: "latag",
              nodes: [
                { label: "Check the length", note: "a few characters first", tone: "rule" },
                { label: "Ask the model", note: "Groq, JSON only", tone: "model" },
                { label: "Validate the reply", note: "schema, one retry", tone: "rule" },
                { label: "Show it, do not save it", note: "until you accept", tone: "data" },
              ],
            },
          ],
        },
        {
          kind: "leads",
          items: [
            {
              lead: "When it asks",
              text: "It waits for a pause, and only once the title has a few characters. A newer request replaces an older one still in flight, so a stale answer is dropped.",
            },
            {
              lead: "What it asks",
              text: "An open-weight model on Groq is told to reply with JSON only. The reply is checked against a schema before the interface sees it, and one retry with a stricter prompt follows if the first reply is unusable.",
            },
            {
              lead: "When it fails",
              text: "If both attempts fail, the dialog stays quiet and you keep typing. A suggestion is a bonus and never a gate on saving the task.",
            },
            {
              lead: "Who decides",
              text: "Title, description and priority are accepted or kept one by one. Typing over a pending suggestion counts as keeping your own.",
            },
            {
              lead: "My part",
              text: "The suggestion logic and the Groq call came with the project I started from. I designed the interface that makes the AI's role visible: a highlighter stroke on suggested text, a Suggested by latag label, and Accept or Keep mine beside each field.",
            },
          ],
        },
        { kind: "image", src: "/latag/suggestion.jpg", alt: "The new task dialog with a highlighted suggestion" },
      ],
    },
    {
      id: "views",
      label: "Views",
      title: "One set of tasks, four views",
      blocks: [
        {
          kind: "p",
          text: "Overview is the default. It opens with one sentence about the week, a two week strip with what is overdue, and where things stand. List, Board and Calendar read from the same tasks, so switching never loses your place. Keys 1 to 4 switch views and C starts a new task.",
        },
        {
          kind: "clip",
          src: "/latag/clip-overview.mp4",
          poster: "/latag/overview.jpg",
          label: "latag: signing in, then reading the two week strip on Overview. Sample data",
        },
        {
          kind: "clip",
          src: "/latag/clip-views.mp4",
          poster: "/latag/board.jpg",
          label: "latag: List, Board with a card dragged to In Progress, Calendar, then dark mode. Sample data",
        },
        {
          kind: "pair",
          items: [
            { src: "/latag/list.jpg", alt: "latag List view" },
            { src: "/latag/calendar.jpg", alt: "latag Calendar view" },
          ],
        },
      ],
    },
    {
      id: "look",
      label: "Look",
      title: "Paper and ink, one pixel of colour",
      blocks: [
        {
          kind: "p",
          text: "In Tagalog, latag means to lay something out so all of it can be seen, which became the brief. An early palette leaned violet and lost the clean feel. The final one keeps the screens close to black and white and spends colour on status and priority only. The mark is an L with a curved foot and a single lime pixel, the same pixel the landing field is built from.",
        },
        {
          kind: "palette",
          items: [
            { name: "Paper", hex: "#fafaf9", role: "Page", weight: 70 },
            { name: "Ink", hex: "#111513", role: "Text and buttons", weight: 20 },
            { name: "Forest", hex: "#06201a", role: "Brand tile and landing", weight: 7 },
            { name: "Lime", hex: "#b9d31a", role: "The pixel and the highlighter", weight: 3 },
          ],
        },
        { kind: "image", src: "/latag/signin.jpg", alt: "latag sign in screen" },
      ],
    },
    {
      id: "next",
      label: "Next",
      title: "What is next",
      blocks: [
        {
          kind: "p",
          text: "The suggestion path has not yet been run against the live model in this build. Next is running it against Groq, noting latency and the odd replies, and checking it on a small set of example tasks. After that come tests and a live demo.",
        },
      ],
    },
  ],
};
