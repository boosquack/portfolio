import type { CaseStudy } from "@/data/case-studies";

/** noot is a solo project. Keep the one-line layout reference at the end, and claim only what the demo does. */
export const NOOT: Partial<Pick<CaseStudy, "layout" | "headline" | "date" | "summary" | "tags" | "meta" | "cover" | "sections">> = {
  layout: "experiment",
  headline: "noot: your workday, sorted",
  cover: { image: "/thumbs/noot.jpg" },
  date: "Dec 2026",
  summary:
    "noot is a workday app built around the person clocking in, with a Philippine calendar of holidays and pay days. It is a front-end demo running on sample data.",
  tags: ["Individual project", "Web app", "Prototype"],
  meta: [
    ["Role", "Product design"],
    ["Timeline", "Dec 2026"],
    ["Team", "Solo"],
    ["Platform", "Web app"],
  ],
  sections: [
    { id: "overview", label: "Overview", blocks: [] },
    {
      id: "why",
      label: "Why",
      title: "The small things, first",
      blocks: [
        {
          kind: "p",
          text: "HR systems are usually shaped around whoever runs payroll. The employee opens them to do small things: time in, file a leave, check a payslip. noot puts those within reach of the first screen.",
        },
        {
          kind: "clip",
          src: "/noot/clip-home.mp4",
          poster: "/noot/home-light.png",
          label: "noot Home: checking in, sending the daily log, then scrolling to the next three weeks",
        },
      ],
    },
    {
      id: "home",
      label: "Home",
      title: "Start the day from Home",
      blocks: [
        {
          kind: "p",
          text: "Check-in sits inside the greeting, so timing in takes one click. Under it are the things waiting on you, a daily log, your leave balance and the next three weeks. The banner is an original lake and volcano scene that turns to night in dark mode.",
        },
        {
          kind: "pair",
          items: [
            { src: "/noot/banner-day.jpg", alt: "The Home banner by day: a lake and volcano" },
            { src: "/noot/banner-night.jpg", alt: "The same banner at night" },
          ],
        },
        { kind: "image", src: "/noot/home-dark.png", alt: "noot Home in dark mode, with the banner at night" },
      ],
    },
    {
      id: "calendar",
      label: "Calendar",
      title: "A month that already knows the local dates",
      blocks: [
        {
          kind: "p",
          text: "Holidays, paydays, deadlines and time off share one calendar. 13th month pay and Rizal Day show up beside everything else.",
        },
        {
          kind: "clip",
          src: "/noot/clip-calendar.mp4",
          poster: "/noot/calendar.png",
          label: "noot Calendar: paging ahead two months, back to today, then picking a holiday",
        },
      ],
    },
    {
      id: "check-in",
      label: "Check-in",
      title: "Time in, then get back to work",
      blocks: [
        {
          kind: "p",
          text: "The shift is drawn as a single line with the current time marked on it. The check-in button, the day's log and the week's attendance stay on one page, with a shortcut to fix a missed day.",
        },
        {
          kind: "clip",
          src: "/noot/clip-checkin.mp4",
          poster: "/noot/checkin.png",
          label: "noot Attendance: checking in, writing the log, then switching to the month view",
        },
      ],
    },
    {
      id: "profile",
      label: "Profile",
      title: "One page for your records",
      blocks: [
        {
          kind: "p",
          text: "Contact details, documents such as NBI clearance with their expiry, emergency contacts, masked bank details and employment information, grouped into cards.",
        },
        {
          kind: "clip",
          src: "/noot/clip-profile.mp4",
          poster: "/noot/profile.png",
          label: "noot My Profile: revealing bank details and scrolling through the records",
        },
      ],
    },
    {
      id: "sign-in",
      label: "Sign in",
      title: "Signing in",
      blocks: [
        {
          kind: "p",
          text: 'The sign-in screen introduces the mark, an "n" made from two clock hands, with one line: "Your workday, sorted."',
        },
        { kind: "image", src: "/noot/signin.png", alt: "noot sign-in screen" },
      ],
    },
    {
      id: "next",
      label: "Next",
      title: "What is next",
      blocks: [
        {
          kind: "p",
          text: "The pay screens are next, designed around how Philippine payroll works.",
        },
      ],
    },
  ],
};
