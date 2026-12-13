import type { CaseStudy } from "@/data/case-studies";

/**
 * Naya case study, told as problem, research, scoping, then decisions shown as
 * before and after. Written for a product engineer and design lead role.
 * The "before-" images are the console as of July 2026, re-run on demo data. Qualitative only: no scores, accuracy figures or usage
 * claims beyond what was actually run. Screenshot slots point at public/naya/*.png.
 */
export const NAYA: Partial<Pick<CaseStudy, "headline" | "date" | "summary" | "tags" | "meta" | "numbered" | "cover" | "sections">> = {
  headline: "One mother. One record. Every hand that cares for her.",
  date: "2025 to 2026",
  numbered: true,
  // the video made for Philippine Startup Challenge XI
  cover: { video: "/naya/pitch.mp4", poster: "/naya/pitch-poster.jpg", sound: true },
  summary:
    "A maternal health coordination ecosystem that keeps a Filipino mother connected to her care from pregnancy to postpartum, through a mobile app for her and a console for her provider. I led the product, the design and the engineering decisions, from the first clinic interview to a beta.",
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
      label: "Overview",
      blocks: [
        {
          kind: "p",
          text: "Naya began as a thesis and grew into a maternal health ecosystem with two sides. Mothers get lessons, a daily log, a chat that knows her stage, and a line to her own midwife or doctor. Providers get a console that shows what she recorded between visits, and says plainly what that data can and cannot tell them.",
        },
        {
          kind: "p",
          text: "I owned it end to end: what to build, how it should look, and how it is wired, including the parts where the software decides what a clinician sees first.",
        },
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
          kind: "p",
          text: "A mother in the Philippines tends to get her care in fragments. A prenatal visit at a clinic that still runs on paper, advice from a Facebook group, questions typed into a general chatbot at night. Her midwife sees one visit at a time, and the rest of the story lives in her head and on her phone.",
        },
        {
          kind: "p",
          text: "The product problem was two audiences sharing one record, where a wrong signal costs more than a missing one. Neither side could be served at the other's expense.",
        },
        {
          kind: "tension",
          heads: ["Mothers need", "Providers need"],
          rows: [
            ["Calm, local in tone, and usable without a stable connection.", "Something quick to scan between patients."],
            ["How she feels stays hers to share.", "Bodily danger signs, so they can act on them."],
            ["One place for what she already notices.", "No new place to type, and nothing that replaces their records."],
          ],
          note: "For both: never present a number as a diagnosis.",
        },
        { kind: "hmw", text: "show a provider what happens between visits, without claiming more than the data can?" },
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
          kind: "journey",
          items: [
            { title: "At home", text: "She notices, logs and remembers.", pain: "Nothing she records at home has anywhere to land." },
            { title: "At the visit", text: "She brings lab results to each consult.", pain: "Sharing across providers is limited unless she consents." },
            { title: "At the desk", text: "Staff write it down on paper.", pain: "Midwives and OBs collect different things, so one form fits neither." },
            { title: "Afterwards", text: "Reports and claims go out.", pain: "Records are retyped for DOH visits, and PhilHealth claims are slow." },
          ],
        },
        {
          kind: "leads",
          items: [
            { lead: "Burned before.", text: "Earlier digitising attempts, an inaccurate OCR scan and a corrupted USB handoff, left staff cautious about anything that promises to replace their records." },
          ],
        },
        {
          kind: "p",
          text: "Providers did not need another place to type. They needed what the mother already knows, in a form they could read quickly and trust, without it replacing the judgement they were trained to make.",
        },
      ],
    },
    {
      id: "reframe",
      label: "Reframe",
      title: "Not another record system. The weeks between visits.",
      blocks: [
        {
          kind: "p",
          text: "A digital copy of the clinic's file was the obvious thing to build, and the thing these clinics had reason to distrust. The gap was somewhere else: everything that happens after she walks out, which no file was catching.",
        },
        {
          kind: "flow",
          lanes: [
            {
              name: "Today",
              nodes: [
                { label: "Visit", note: "Written on paper", tone: "data" },
                { label: "Weeks at home", note: "Nothing lands anywhere", tone: "data" },
                { label: "Next visit", note: "Recalled from memory", tone: "human" },
              ],
            },
            {
              name: "With Naya",
              nodes: [
                { label: "Visit", note: "Clinic keeps its records", tone: "data" },
                { label: "She logs at home", note: "Vitals, symptoms, mood", tone: "data" },
                { label: "Rules check it", note: "Danger signs flagged", tone: "rule" },
                { label: "Provider reads it", note: "Before the next visit", tone: "human" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "scope",
      label: "Scoping",
      title: "Narrowing to what a provider would trust",
      blocks: [
        {
          kind: "shift",
          from: { title: "Taking over the clinic's records", chips: ["Scanning paper files", "Hospital referral view", "A score that diagnoses"] },
          to: {
            title: "Putting what she records in front of her provider",
            items: [
              { name: "Log", text: "Blood pressure, weight, mood, symptoms, water and appointments." },
              { name: "Read", text: "A console that shows it between visits, labelled for what it is." },
              { name: "Flag", text: "Danger signs from written rules, citing the reading." },
              { name: "Learn", text: "Lessons matched to her week, each with a reason." },
            ],
          },
        },
        {
          kind: "leads",
          items: [
            { lead: "For mothers.", text: "One place to log, learn and reach her own midwife or doctor." },
            { lead: "For providers.", text: "Context before the visit, with no new form to fill in for her." },
          ],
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
      ],
    },
    {
      id: "decisions",
      label: "Decisions",
      title: "Design decisions",
      blocks: [
        {
          kind: "p",
          text: "Most of the work was deciding what Naya should not claim. These are the calls that set its character, with what came before.",
        },

        { kind: "decision", title: "Who decides when to worry", tag: "Console", note: "From a model's score to a rule that shows its reading" },
        {
          kind: "stage",
          label: "Before",
          note: "AI risk score",
          image: { src: "/naya/before-risk.png", alt: "Earlier patient page with an AI Health Risk Assessment showing High at 80 percent confidence" },
          marks: [
            { ok: false, text: "Trained on a public dataset, not validated on Filipino mothers" },
            { ok: false, text: "Got only age and blood pressure from real app data. The other inputs were normal stand-ins" },
            { ok: false, text: "Told the provider to act: immediate clinical review recommended" },
          ],
        },
        { kind: "hmw", text: "raise an alarm that a provider can check for herself?" },
        {
          kind: "stage",
          label: "Now",
          note: "Danger signs from rules",
          final: true,
          image: { src: "/naya/console-risk.png", alt: "Danger signs panel listing each flag with the reading that caused it" },
          marks: [
            { ok: true, text: "WHO and DOH thresholds, written as rules and not learned" },
            { ok: true, text: "Each flag points at the reading or symptom behind it" },
            { ok: true, text: "The model score stays off until it can be retrained on consented local data" },
          ],
        },

        { kind: "decision", title: "What the worklist says about a patient", tag: "Console", note: "From a risk colour to her own numbers" },
        {
          kind: "stage",
          label: "Before",
          note: "Low, moderate, high",
          image: { src: "/naya/before-patients.png", alt: "Earlier patient list with a risk column and low, moderate and high filters" },
          marks: [
            { ok: true, text: "Quick to scan between patients" },
            { ok: false, text: "Sorted people into tiers on the strength of that same model" },
            { ok: false, text: "A colour said more than the data could" },
          ],
        },
        {
          kind: "stage",
          label: "Now",
          note: "Checkups and recent trend",
          final: true,
          image: { src: "/naya/console-patients.png", alt: "Patient list with last checkup, next checkup and recent trend" },
          marks: [
            { ok: true, text: "Last and next checkup for every patient" },
            { ok: true, text: "A change in her own readings, stated as a number" },
            { ok: true, text: "No risk score and no risk filter" },
          ],
        },

        { kind: "decision", title: "A severe headache that scored nothing", tag: "Data", note: "A silent bug between the phone and the rules engine" },
        {
          kind: "p",
          text: "Tracing every value from the screen where she enters it to the screen where a provider reads it turned up a fault that no screen would show. The app was overwriting how severe each symptom was.",
        },
        {
          kind: "flow",
          lanes: [
            {
              name: "Before",
              nodes: [
                { label: "Severe headache", note: "Catalog severity 4", tone: "data" },
                { label: "App sends 2", note: "The default for every symptom", tone: "data" },
                { label: "Rules engine", note: "Scores zero points", tone: "rule" },
                { label: "No alert", tone: "human" },
              ],
            },
            {
              name: "Now",
              nodes: [
                { label: "Severe headache", note: "Catalog severity 4", tone: "data" },
                { label: "App sends none", note: "Unless one was asked for", tone: "data" },
                { label: "Rules engine", note: "Reads the catalog's 4", tone: "rule" },
                { label: "Alert", tone: "human" },
              ],
            },
          ],
        },

        { kind: "decision", title: "Learning without a trail", tag: "Mother app", note: "From a quest path to a hub she can browse" },
        {
          kind: "stage",
          label: "Before",
          note: "Quest path",
          marks: [
            { ok: false, text: "Lessons unlocked one at a time along a map" },
            { ok: false, text: "Too intensive to keep feeding, so the code was removed" },
          ],
        },
        {
          kind: "stage",
          label: "Now",
          note: "Free browsing with a weekly path",
          final: true,
          phone: true,
          image: { src: "/naya/app-learn.png", alt: "Learn tab with a week 22 path and lessons matched to her pregnancy" },
          marks: [
            { ok: true, text: "She picks what to read or watch" },
            { ok: true, text: "A short weekly path built from her logs and stage" },
            { ok: true, text: "Each suggestion carries a short reason" },
          ],
        },

        { kind: "decision", title: "A home that carries her day", tag: "Mother app", note: "From a dashboard with a picture to today's state" },
        {
          kind: "stage",
          label: "Before",
          note: "Four tiles and a garden",
          marks: [
            { ok: false, text: "The garden looked the same on day 1 and day 200" },
            { ok: false, text: "Points piled up with nothing to spend them on" },
          ],
        },
        {
          kind: "stage",
          label: "Now",
          note: "Today",
          final: true,
          phone: true,
          image: { src: "/naya/app-home.png", alt: "Today tab with her pregnancy week, a calendar and what she has logged so far" },
          marks: [
            { ok: true, text: "What she has logged today is on the first screen" },
            { ok: true, text: "Her pregnancy week and calendar sit with it" },
            { ok: true, text: "Points now have a place to go, the seed and decor nook" },
          ],
        },

        { kind: "h3", text: "Three more things it refuses to say" },
        {
          kind: "leads",
          items: [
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
            { lead: "Mobile.", text: "Flutter, with Today, Care, Learn and Profile tabs around one Log button, and Naya's chat floating on every screen. She can log and read offline, and it syncs once she is back online. Points and badges reward consistency." },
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
            { src: "naya/app-home.png", label: "Today", ratio: "9 / 19" },
            { src: "naya/app-learn.png", label: "Learn", ratio: "9 / 19" },
            { src: "naya/app-track.png", label: "All logs", ratio: "9 / 19" },
            { src: "naya/app-care.png", label: "Care", ratio: "9 / 19" },
          ],
        },
        { kind: "h3", text: "Clinician console" },
        {
          kind: "p",
          text: "Each patient page has six tabs: Home Logs, Records, Background, Vitals, Labs and Vitamins. A sticky bar keeps the patient's name in view while scrolling. SOAP notes, prescriptions and medical certificates share one chronological list. Midwives and nurses can write prescriptions, and certificates stay with physicians.",
        },
        {
          kind: "slots",
          items: [
            { src: "naya/console-home-logs.png", label: "Home Logs", ratio: "16 / 10" },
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
      id: "reflection",
      label: "Reflection",
      title: "What I would carry forward",
      blocks: [
        {
          kind: "reflect",
          items: [
            { title: "Find the real problem first", text: "Providers did not need another place to type. Once that was clear, a lot of features either followed from it or dropped off the list." },
            { title: "Data has to earn its claim", text: "A model can print a confident percentage from two real inputs. Showing the reading behind a flag is worth more than the score." },
            { title: "Follow a value all the way", text: "The severity bug sat between an app and a rules engine that each looked fine. I trace a value end to end before trusting either side." },
          ],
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
