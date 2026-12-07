import type { CaseStudy } from "@/data/case-studies";

/**
 * Naya case study, structured after the Fallow page: narrative headings, short
 * paragraphs, bold lead-in lines, wide images. Written for a product engineer
 * and design lead role. Qualitative only: no scores, accuracy figures or usage
 * claims beyond what was actually run. Screenshot slots point at public/naya/*.png.
 */
export const NAYA: Partial<Pick<CaseStudy, "headline" | "date" | "summary" | "tags" | "meta" | "sections">> = {
  headline: "One mother. One record. Every hand that cares for her.",
  date: "2025 to 2026",
  summary:
    "A maternal care app for Filipino mothers and the clinician console that reads what she logs. I led the product, the design and the engineering decisions, from the first clinic interview to a beta.",
  tags: ["Product", "Engineering", "Health"],
  meta: [
    ["Role", "Product Engineer & Design Lead"],
    ["Timeline", "2025 to 2026"],
    ["Team", "Small team, I led"],
    ["Platform", "Mobile app & web console"],
  ],
  sections: [
    {
      id: "context",
      label: "Context",
      blocks: [
        {
          kind: "p",
          text: "Naya began as a thesis and grew into a product with two sides. Mothers get lessons, a daily log, a chat that knows her stage, and a line to her own midwife or doctor. Providers get a console that shows what she recorded between visits, and says plainly what that data can and cannot tell them.",
        },
        {
          kind: "p",
          text: "I owned it end to end: what to build, how it should look, and how it is wired, including the parts where the software decides what a clinician sees first.",
        },
      ],
    },
    {
      id: "problem",
      label: "Problem",
      title: "Care arrives in pieces",
      blocks: [
        {
          kind: "p",
          text: "A mother in the Philippines tends to get her care in fragments. A prenatal visit at a clinic that still runs on paper, advice from a Facebook group, questions typed into a general chatbot at night. Her midwife sees one visit at a time, and the rest of the story lives in her head and on her phone.",
        },
        {
          kind: "p",
          text: "The product problem was two audiences sharing one record, where a wrong signal costs more than a missing one. I wrote it down as a three line brief.",
        },
        {
          kind: "leads",
          items: [
            { lead: "Mothers.", text: "Calm, local in tone, and usable without a stable connection." },
            { lead: "Providers.", text: "Quick to scan between patients, and honest about what the data can say." },
            { lead: "Both.", text: "Never present a number as a diagnosis." },
          ],
        },
      ],
    },
    {
      id: "research",
      label: "Research",
      title: "What the clinics showed me",
      blocks: [
        {
          kind: "p",
          text: "Nine partner clinics and health units shaped Naya through needs assessment interviews and walkthroughs. I looked closer at two of them, an OB's clinic and a government affiliated midwife clinic, and followed what staff actually do from intake to follow up.",
        },
        {
          kind: "leads",
          items: [
            { lead: "Paper first.", text: "Both clinics keep records on paper, so nothing a mother logs at home has anywhere to land." },
            { lead: "Burned before.", text: "Earlier digitising attempts, an inaccurate OCR scan and a corrupted USB handoff, left staff cautious about anything that promises to replace their records." },
            { lead: "Reporting is retyping.", text: "The midwife clinic retypes a month of records for visits from the DOH. The data exists, but only as handwriting." },
            { lead: "Slow claims.", text: "PhilHealth claims go through a slow third party service, which adds waiting on top of the paperwork." },
            { lead: "Different forms.", text: "Midwives and OBs collect different patient information, so one fixed form fits neither well." },
            { lead: "Patients carry results.", text: "Mothers bring lab results to each consult and the provider decides whether to order new ones. Sharing across providers is limited unless the patient consents." },
          ],
        },
        {
          kind: "p",
          text: "Providers did not need another place to type. They needed what the mother already knows, in a form they could read quickly and trust, without it replacing the judgement they were trained to make.",
        },
      ],
    },
    {
      id: "approach",
      label: "Approach",
      title: "Two products, one record",
      blocks: [
        {
          kind: "p",
          text: "I treated the console as the benchmark and the mobile app as the thing to bring up to it. Everything a mother logs flows one way into the record, and two separate paths decide what happens next. Only one of them is allowed to raise an alarm.",
        },
        {
          kind: "flow",
          lanes: [
            {
              name: "Escalation",
              nodes: [
                { label: "Mother's logs", note: "Vitals, symptoms, mood", tone: "data" },
                { label: "Rules engine", note: "WHO and DOH danger signs", tone: "rule" },
                { label: "Danger signs panel", note: "Cites the reading behind it", tone: "rule" },
                { label: "Provider decides", tone: "human" },
              ],
            },
            {
              name: "Prioritisation",
              nodes: [
                { label: "Mother's logs", note: "Stage, interests, activity", tone: "data" },
                { label: "Ranking and risk signal", note: "Advisory, never a diagnosis", tone: "model" },
                { label: "What she sees first", note: "Lessons, with a reason", tone: "model" },
              ],
            },
          ],
        },
        {
          kind: "leads",
          items: [
            { lead: "Interview.", text: "Needs assessment with partner clinics, then a workflow analysis at two of them." },
            { lead: "List what she can log.", text: "Blood pressure, weight, mood, symptoms, water and appointments. Each becomes a source the console shows, with a plain label for what it is and is not." },
            { lead: "Prototype the console.", text: "Screenshots and a written brief went into Claude Design to explore the clinician side. I then rebuilt it in code." },
            { lead: "Audit the app against it.", text: "Once the dashboard felt right, I audited the Flutter app against it and wrote a ranked fix list, from must fix before beta down to polish." },
            { lead: "Rework tab by tab.", text: "Track, Care and Learn first, Home last." },
            { lead: "Test with real users.", text: "A free exploration session with mothers, and task based sessions with midwives." },
          ],
        },
        {
          kind: "slots",
          items: [{ src: "naya/process-board.png", label: "Process: design board or early console sketch", ratio: "16 / 9" }],
        },
      ],
    },
    {
      id: "decisions",
      label: "Decisions",
      title: "Five things the product refuses to say",
      blocks: [
        {
          kind: "p",
          text: "Most of the design work was deciding what Naya should not claim. These five choices set its character.",
        },
        {
          kind: "leads",
          items: [
            {
              lead: "Learning without a trail.",
              text: "I considered a path of quests that unlocks one lesson at a time. I chose a free browsing Learning Hub with a weekly path built from her logs and stage, each suggestion carrying a short reason. A catalogue of 71 lessons needs browsing and filtering more than it needs a trail.",
            },
            {
              lead: "Who decides when to worry.",
              text: "I considered letting the risk model flag patients. I chose a separate rules engine for danger signs, based on WHO antenatal guidance and DOH references, and kept the model to prioritising content. A flag should point at the reading that caused it, and the rules do. The model's risk pill never recommends care and never drives the worklist order.",
            },
            {
              lead: "Silence, not an all clear.",
              text: "I considered a green state that says nothing was found. I chose to render nothing at all when no threshold is crossed. The engine reads one day of logs, so the absence of a flag is not a clean bill of health, and the interface should not suggest it is.",
            },
            {
              lead: "Describe, do not score.",
              text: "I considered a single risk score on the home logs view. I chose descriptive summaries with a short list of things worth asking. What a mother logged herself is context for a conversation, and a grade would claim more than the data can support.",
            },
            {
              lead: "Two kinds of worry.",
              text: "I considered sending everything she tells the chat to her provider. I chose to surface physical danger signs in her own words and to keep how she feels out of the dashboard. Providers need to act on bodily danger. How she feels is hers to share, and the chat only works if she trusts it.",
            },
          ],
        },
      ],
    },
    {
      id: "build",
      label: "Build",
      title: "How it is built",
      blocks: [
        {
          kind: "leads",
          items: [
            { lead: "Mobile.", text: "Flutter, five tabs: Home, Learn, Naya, Track and Care. She can log and read offline, and it syncs once she is back online. Points and badges reward consistency." },
            { lead: "Backend.", text: "Django REST on PostgreSQL in one monorepo. The provider console is server rendered Django." },
            { lead: "Escalation.", text: "A deterministic rules engine reads the day's logs against WHO antenatal guidance and DOH references. Guard tests in the repo enforce that a model never drives escalation." },
            { lead: "Personalisation.", text: "A transparent weighted score ranks lessons by health relevance, risk urgency, pregnancy stage, freshness and engagement, with a diversity pass so one topic cannot flood the list. The weights are hand tuned, not learned, and the page says so. The risk signal is advisory only." },
            { lead: "MamaBot.", text: "A hosted Llama 3.1 8B on Groq, steered by a system prompt with the Naya persona and replying in Taglish. It is prompted, not fine tuned." },
            { lead: "Content.", text: "71 lessons from DOH and WHO books, kept as files and reviewed by clinicians before they ship. Never bulk generated." },
            { lead: "Connection.", text: "A provider registers, an admin approves, and the provider gets an invite code or QR. The mother enters it, and the provider accepts. Messages between them run on Mesibo." },
            { lead: "Quality.", text: "A 25 finding audit of the provider console across safety, clinical integrity and correctness, and a ranked audit of the Flutter app, were worked through before the beta." },
            { lead: "Privacy.", text: "Consent comes before an account exists, and mother details are pseudonymised before they reach the chatbot." },
          ],
        },
      ],
    },
    {
      id: "system",
      label: "System",
      title: "One look for both screens",
      blocks: [
        {
          kind: "p",
          text: "The console is built for reading, not for delight. Surfaces stay near white so the data carries the colour, and each accent has one job. Gold marks the main clinical action, a new record, and nothing else. Hairlines separate things instead of shadows.",
        },
        {
          kind: "palette",
          items: [
            { name: "Canvas", hex: "#F6F7F5", role: "Page background", weight: 46 },
            { name: "Card", hex: "#FFFFFF", role: "Panels, tables, popovers", weight: 24 },
            { name: "Sidebar", hex: "#16231F", role: "Navigation", weight: 14 },
            { name: "Primary", hex: "#2B6C5C", role: "Selection, links, active states", weight: 9 },
            { name: "Data teal", hex: "#52707A", role: "Charts and logged days", weight: 4 },
            { name: "Gold", hex: "#C9971F", role: "The main clinical action", weight: 2 },
            { name: "Alert", hex: "#C1483A", role: "Unread counts only", weight: 1 },
            { name: "Hairline", hex: "#E3E7E3", role: "Borders", weight: 0 },
          ],
        },
        {
          kind: "p",
          text: "Two families from one superfamily. Sans for people and prose, mono for anything that was measured, so a clinician can tell a name from a number without reading either.",
        },
        {
          kind: "specimen",
          items: [
            { face: "sans", name: "IBM Plex Sans", weights: "400 · 500 · 600 · 700", role: "Names, headings, buttons, body", sample: "My patients" },
            { face: "mono", name: "IBM Plex Mono", weights: "400 · 500 · 600", role: "Weeks, dates, readings, counts", sample: "W22 · 14 Nov" },
          ],
        },
        {
          kind: "p",
          text: "A flower, Sampaguita, is the mascot for the mother app. It has no face of an animal or a person, so no mother is asked to see herself in a character.",
        },
      ],
    },
    {
      id: "screens",
      label: "Screens",
      title: "The screens",
      blocks: [
        { kind: "h3", text: "Mother app" },
        {
          kind: "slots",
          items: [
            { src: "naya/app-home.png", label: "Home", ratio: "9 / 19" },
            { src: "naya/app-learn.png", label: "Learn", ratio: "9 / 19" },
            { src: "naya/app-track.png", label: "Track", ratio: "9 / 19" },
            { src: "naya/app-care.png", label: "Care", ratio: "9 / 19" },
          ],
        },
        { kind: "h3", text: "Clinician console" },
        {
          kind: "p",
          text: "A worklist with a risk filter, then a patient page with five tabs: Home Logs, Records, Background, Vitals and Labs. A sticky bar keeps the patient's name in view while scrolling. SOAP notes, prescriptions and medical certificates share one chronological list. Midwives and nurses can write prescriptions, and certificates stay with physicians.",
        },
        {
          kind: "slots",
          items: [
            { src: "naya/console-patients.png", label: "Patients list", ratio: "16 / 10" },
            { src: "naya/console-home-logs.png", label: "Home Logs", ratio: "16 / 10" },
            { src: "naya/console-risk.png", label: "Risk explanation", ratio: "16 / 10" },
            { src: "naya/console-records.png", label: "Records", ratio: "16 / 10" },
          ],
          caption: "Screens use seeded demo patients.",
        },
      ],
    },
    {
      id: "result",
      label: "Result",
      title: "What testing showed",
      blocks: [
        {
          kind: "p",
          text: "About thirty mothers used the app for one day each, through the deployed website. They started with roughly half an hour of free navigation and finished with a questionnaire from our school. Two midwives worked through the console on seeded demo patients.",
        },
        {
          kind: "list",
          items: [
            "In a functional test of the adaptive recommendations, the weekly lessons matched what a mother's logs should lead to.",
            "Both midwives said they would like to keep using the console, because they believe it would help their documentation.",
          ],
        },
        {
          kind: "p",
          text: "This was a feasibility study, so I am not reporting scores. Nobody used Naya on their own, since the team decided who tried it. The midwives used demo data, not real patients, and the partner clinics shaped the product but did not run it. Real use in a clinic is the next test.",
        },
      ],
    },
    {
      id: "next",
      label: "Next",
      title: "Where it stands",
      blocks: [
        {
          kind: "leads",
          items: [
            { lead: "Now.", text: "Add a safety net in the chat for explicit distress phrases in English and Tagalog, with verified hotlines, described honestly as phrase interception and not detection." },
            { lead: "Now.", text: "Encrypt the offline logs on the phone, and put a data agreement in place with each clinic before any real patient data touches the console." },
            { lead: "Next.", text: "Run the console in one clinic with real records. Scanning old paper files is planned, and given the history with OCR, it should be tried with staff watching." },
            { lead: "Next.", text: "Replace the current risk model once a better dataset for Filipino mothers is found. The rules engine stays the only path to escalation." },
            { lead: "Later.", text: "A light referral view for the receiving hospital, so a referral carries her story with it. Today it is a prototype idea and not built." },
          ],
        },
        { kind: "sign", text: "One mother. One record. Every hand that cares for her." },
      ],
    },
  ],
};
