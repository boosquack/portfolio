import type { CaseStudy } from "@/data/case-studies";

/**
 * Personal project, still a prototype. Claim only what the app does today: no syncing, no offline mode,
 * nothing booked yet. The trip is upcoming, so keep it in the present or future tense.
 */
export const CAMIGUIN: Partial<Pick<CaseStudy, "layout" | "headline" | "date" | "summary" | "tags" | "meta" | "cover" | "sections">> = {
  layout: "experiment",
  headline: "Camiguin: our first family trip",
  cover: { image: "/thumbs/camiguin-trip.jpg" },
  date: "Dec 2026",
  summary:
    "A phone web app for five days in Camiguin that keeps the plan, the tickets and who paid for what in one place. I am building it before we go.",
  tags: ["Personal project", "Web app", "Prototype"],
  meta: [
    ["Role", "Designer and developer"],
    ["Timeline", "Weeks before the trip"],
    ["Team", "Me"],
    ["Platform", "Web app"],
    ["Built with", "React, TypeScript, Claude"],
  ],
  sections: [
    { id: "overview", label: "Overview", blocks: [] },
    {
      id: "why",
      label: "Why",
      title: "The first one",
      blocks: [
        {
          kind: "p",
          text: "This will be the first trip our family takes together. For a long time it was not something we could afford. Now we can, and I want it to go well.",
        },
        {
          kind: "p",
          text: "Getting from General Santos to Camiguin takes a bus, a van and a ferry, with times to remember and costs to share between five of us. I wanted one place that holds all of it and still feels like the start of a holiday.",
        },
      ],
    },
    {
      id: "join",
      label: "Join",
      title: "No accounts, just a code and your name",
      blocks: [
        {
          kind: "p",
          text: "The app opens on footage of the island. You type a six character trip code, tap your name, and the phone remembers who is holding it. Each of us gets a small drawn character as a face.",
        },
        {
          kind: "clip",
          src: "/camiguin/clip-join.mp4",
          poster: "/camiguin/poster-join.jpg",
          label: "Camiguin Trip: entering the trip code, picking a name and landing on day one",
        },
      ],
    },
    {
      id: "days",
      label: "Days",
      title: "Five days, one page each",
      blocks: [
        {
          kind: "p",
          text: "Each day opens on a photo and lists its stops in time order, with tips, a heads-up, things not to forget and map links. The travel day starts at 1:00 AM, so the first thing on that page is the bus.",
        },
        {
          kind: "clip",
          src: "/camiguin/clip-days.mp4",
          poster: "/camiguin/poster-days.jpg",
          label: "Camiguin Trip: scrolling through day one, then switching to days two and three",
        },
      ],
    },
    {
      id: "bookings",
      label: "Bookings",
      title: "Tickets, and what to bring on each leg",
      blocks: [
        {
          kind: "p",
          text: "Rides are drawn as tickets with the route, the time, a rough price and what to pack. Once something is booked, you can save its reference and attach a screenshot of the ticket.",
        },
        { kind: "image", src: "/camiguin/bookings.jpg", alt: "Three views of the bookings screen: a ticket to book, the same ticket marked booked, and the ferry" },
      ],
    },
    {
      id: "money",
      label: "Money",
      title: "Who paid for what",
      blocks: [
        {
          kind: "p",
          text: "Add an expense, choose who shared it, and the app keeps the balances. It splits equally or by exact amounts, counts in centavos so shares always add up, and turns the balances into a short list of who pays whom. The amounts on screen are sample data.",
        },
        {
          kind: "clip",
          src: "/camiguin/clip-money.mp4",
          poster: "/camiguin/poster-money.jpg",
          label: "Camiguin Trip: adding an expense, then opening the totals",
        },
      ],
    },
    {
      id: "crew",
      label: "Crew",
      title: "Everything else in the bag",
      blocks: [
        {
          kind: "p",
          text: "A packing guide that adds up the weight, tips for buses and boats, emergency numbers, a trip album and a recap with a sketch map of the stops.",
        },
        { kind: "image", src: "/camiguin/crew.jpg", alt: "The crew screen, the packing guide and the trip recap" },
      ],
    },
    {
      id: "next",
      label: "Next",
      title: "Before we leave",
      blocks: [
        {
          kind: "p",
          text: "Each phone keeps its own copy for now, so syncing the five of them is the next job, followed by working offline where there is no signal. The stay is not chosen yet, and the times and prices are drafts to confirm.",
        },
        {
          kind: "p",
          text: "The approach takes after Phili '26, Kush Bothra's trip app for his friends. The photos and video in these screens are by @patrickdcz, standing in until we have our own.",
        },
      ],
    },
  ],
};
