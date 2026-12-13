import type { CaseStudy } from "@/data/case-studies";

/**
 * Naya case study, told mostly in pictures for an AI product engineer reader: the maternal care
 * problem, how Naya answers it, where AI is used and where it is not, how it was checked and tested.
 * Keep prose to a line per section. The demo clips are made from real screenshots on demo data
 * (transitions, taps and zooms only). Qualitative only: no scores, accuracy figures or usage claims.
 * The national figure is the UN modelled estimate (World Bank indicator SH.STA.MMRT, 2023).
 */
export const NAYA: Partial<Pick<CaseStudy, "headline" | "date" | "summary" | "tags" | "meta" | "numbered" | "cover" | "sections">> = {
  headline: "One mother. One record. Every hand that cares for her.",
  date: "2025 to 2026",
  numbered: true,
  // the video made for Philippine Startup Challenge XI
  cover: { video: "/naya/pitch.mp4", poster: "/naya/pitch-poster.jpg", sound: true },
  summary:
    "A maternal health coordination ecosystem from pregnancy to postpartum. I led the product, the design and the engineering decisions.",
  tags: ["AI Product", "Engineering", "Maternal Health"],
  meta: [
    ["Role", "Product Engineer & Design Lead"],
    ["Timeline", "2025 to 2026"],
    ["Team", "Small team, I led"],
    ["Platform", "Mobile app & web console"],
  ],
  sections: [
    {
      id: "context",
      label: "Overview",
      blocks: [
        { kind: "p", text: "An app for the mother, a console for her midwife or doctor, one record between them." },
        {
          kind: "stats",
          items: [
            { value: "9", label: "partner clinics and health units" },
            { value: "~30", label: "mothers in a one day trial" },
            { value: "2", label: "midwives testing the console" },
            { value: "Champion", label: "Philippine Startup Challenge XI, regional" },
          ],
        },
      ],
    },
    {
      id: "problem",
      label: "Problem",
      title: "Care arrives in pieces",
      blocks: [
        {
          kind: "bars",
          items: [
            { value: 84, display: "84", label: "Maternal deaths per 100,000 live births, Philippines, 2023", strong: true },
            { value: 70, display: "<70", label: "Global target for 2030" },
          ],
          caption: "UN modelled estimate. Naya works on one part of this: continuity of care.",
        },
        {
          kind: "timeline",
          items: [
            { art: "home", title: "At home", pain: "What she notices has nowhere to land." },
            { art: "visit", title: "At the visit", pain: "Her midwife sees one visit at a time." },
            { art: "desk", title: "At the desk", pain: "Staff write it all down on paper." },
            { art: "report", title: "Afterwards", pain: "Records are typed again for reports and claims." },
          ],
        },
        { kind: "hmw", text: "show a provider what happens between visits, without claiming more than the data can?" },
      ],
    },
    {
      id: "solution",
      label: "Solution",
      title: "Closing the weeks between visits",
      blocks: [
        {
          kind: "scope",
          items: [
            { title: "Prenatal visit", note: "Clinic's records" },
            { title: "Weeks at home", note: "She logs", focus: true },
            { title: "Before the next one", note: "Provider reads", focus: true },
            { title: "Next visit", note: "Clinic's records" },
          ],
          caption: "Naya fills the middle. It does not replace what the clinic already keeps.",
        },
        { kind: "demo", phone: true, n: "01", title: "She logs at home", text: "Vitals, mood and symptoms, even offline.", src: "/naya/demo-log.mp4", poster: "/naya/demo-log.jpg" },
        { kind: "demo", n: "02", title: "Her provider sees it", text: "Danger signs, each with the reading behind it.", src: "/naya/demo-provider.mp4", poster: "/naya/demo-provider.jpg" },
        { kind: "demo", phone: true, n: "03", title: "She learns for her week", text: "Short lessons matched to her stage.", src: "/naya/demo-learn.mp4", poster: "/naya/demo-learn.jpg" },
      ],
    },
    {
      id: "ai",
      label: "AI decisions",
      title: "AI can suggest. Only rules can raise an alarm.",
      blocks: [
        {
          kind: "flow",
          lanes: [
            {
              name: "Alarms",
              nodes: [
                { label: "Her logs", note: "Vitals, symptoms", tone: "data" },
                { label: "Rules engine", note: "WHO and DOH references", tone: "rule" },
                { label: "Danger sign", note: "Shows the reading", tone: "rule" },
                { label: "Provider decides", tone: "human" },
              ],
            },
            {
              name: "Suggestions",
              nodes: [
                { label: "Her stage", note: "And what she reads", tone: "data" },
                { label: "Weighted ranking", note: "Hand tuned", tone: "model" },
                { label: "Lessons", note: "Each with a reason", tone: "model" },
              ],
            },
            {
              name: "Chat",
              nodes: [
                { label: "Her question", note: "Details pseudonymised", tone: "data" },
                { label: "Llama 3.1 8B", note: "On Groq, prompted", tone: "model" },
                { label: "Reply in Taglish", tone: "model" },
              ],
            },
          ],
        },
        { kind: "h3", text: "What I took out" },
        {
          kind: "stage",
          label: "Before",
          note: "AI risk score",
          image: { src: "/naya/before-risk.png", alt: "Earlier patient page with an AI Health Risk Assessment showing High at 80 percent confidence" },
          marks: [
            { ok: false, text: "Not validated on Filipino mothers" },
            { ok: false, text: "Only two of its inputs came from real app data" },
          ],
        },
        {
          kind: "stage",
          label: "Now",
          note: "Rules",
          final: true,
          image: { src: "/naya/console-risk.png", alt: "Danger signs panel listing each flag with the reading that caused it" },
          marks: [
            { ok: true, text: "Every flag points at a reading or symptom" },
            { ok: true, text: "The score stays off until retrained on consented local data" },
          ],
        },
      ],
    },
    {
      id: "build",
      label: "Build",
      title: "One system, two screens",
      blocks: [
        {
          kind: "map",
          steps: [
            {
              title: "She logs",
              phone: true,
              shots: [
                { src: "/naya/app-home.png", alt: "Today tab" },
                { src: "/naya/app-track.png", alt: "All logs screen" },
              ],
            },
            { title: "Rules check", shots: [], rules: ["Blood pressure 152/100: high for pregnancy", "Swelling, vision changes: possible preeclampsia"] },
            {
              title: "Provider reads",
              shots: [
                { src: "/naya/console-patients.png", alt: "Patient list" },
                { src: "/naya/console-home-logs.png", alt: "Home logs for one patient" },
              ],
            },
            {
              title: "Care continues",
              phone: true,
              shots: [
                { src: "/naya/app-care.png", alt: "Care tab with the next visit booked" },
                { src: "/naya/app-learn.png", alt: "Learn tab" },
              ],
            },
          ],
          stack: ["Flutter", "Django REST", "PostgreSQL", "Offline logging"],
        },
        { kind: "h3", text: "The bug no screen would show: a severe headache that scored nothing" },
        {
          kind: "flow",
          lanes: [
            {
              name: "Before",
              nodes: [
                { label: "Severe headache", note: "Severity 4", tone: "data" },
                { label: "App sends 2", note: "For every symptom", tone: "data" },
                { label: "No alert", tone: "human" },
              ],
            },
            {
              name: "Now",
              nodes: [
                { label: "Severe headache", note: "Severity 4", tone: "data" },
                { label: "Rules read 4", note: "Nothing overwrites it", tone: "rule" },
                { label: "Alert", tone: "human" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "result",
      label: "Result",
      title: "What testing showed",
      blocks: [
        {
          kind: "people",
          groups: [
            { count: 30, label: "About 30 mothers, one day each", result: "Weekly lessons matched what their logs should lead to in a functional test." },
            { count: 2, label: "2 midwives, demo patients", result: "Both would like to keep using the console." },
          ],
        },
        { kind: "p", text: "A feasibility study, not proof of better health outcomes. Real clinic use is the next test." },
        { kind: "h3", text: "Next" },
        {
          kind: "roadmap",
          items: [
            { when: "Now", title: "Hotlines for distress phrases in chat" },
            { when: "Now", title: "Encrypted offline logs" },
            { when: "Next", title: "A data agreement with each clinic" },
            { when: "Then", title: "One clinic with real records" },
          ],
        },
        { kind: "sign", text: "One mother. One record. Every hand that cares for her." },
      ],
    },
  ],
};
