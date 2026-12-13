import type { CaseStudy } from "@/data/case-studies";

/**
 * Himmel case study, told mostly in pictures. My part was the design (the scrapbook look and how the
 * AI shows up in it), so the AI section describes the team's pipeline from the public repo and says
 * whose work it is. Qualitative only: no scores or usage claims. Every fact here comes from the repo
 * (README, docs/DESIGN.md, ADRs, apps/web/src/ai, eval/) or from the brief.
 * Screens are the Figma mockups at public/himmel/*.png (placeholder copy); the demo clips are made
 * from those mockups with taps and transitions.
 */
export const HIMMEL: Partial<Pick<CaseStudy, "headline" | "date" | "summary" | "tags" | "meta" | "sections">> = {
  headline: "A scrapbook that only remembers what they said.",
  date: "September 2026",
  summary: "A consent-based family memory archive for Filipino families, entered in AppCon 2026. My part was the design.",
  tags: ["Design", "AI", "OFW families"],
  meta: [
    ["Role", "Product Designer, UI and AI experience"],
    ["Timeline", "September 2026"],
    ["Team", "Team-03, AppCon 2026"],
    ["Platform", "Mobile-first web app"],
  ],
  sections: [
    {
      id: "context",
      label: "Context",
      blocks: [
        { kind: "p", text: "Record a loved one while they are alive. When the time comes, the same archive becomes their memorial." },
        {
          kind: "cards",
          cols: 3,
          items: [
            { icon: "mic", title: "While they are here", text: "Stories, voice and recipes" },
            { icon: "check", title: "The family reviews", text: "Only reviewed memories can be searched" },
            { icon: "sun", title: "When the time comes", text: "It plays back as a recap of their life" },
          ],
        },
        {
          kind: "links",
          items: [
            { label: "Live app", href: "https://appcon2026-aimmortality-himmel-five.vercel.app/home", note: "Runs on a fictional demo family" },
            { label: "Source on GitHub", href: "https://github.com/Alexandre-Nevero/appcon2026-aimmortality-himmel", note: "MIT licensed" },
          ],
        },
      ],
    },
    {
      id: "problem",
      label: "Problem",
      title: "Digital immortality has a creepy default",
      blocks: [
        { kind: "p", text: "An AI that talks like them puts invented words in the mouth of someone who can no longer object." },
        {
          kind: "versus",
          sides: [
            {
              title: "The easy version",
              ok: false,
              chat: [
                { me: true, text: "Nanay, are you there?" },
                { text: "Yes, anak. I am right here." },
              ],
            },
            {
              title: "Himmel",
              ok: true,
              chat: [
                { me: true, text: "Where did she live most of her life?" },
                { text: "Nanay lived most of her life in the province of Sarangani.", source: "from them" },
                { me: true, text: "What was her wedding day like?" },
                { text: "Hindi pa alam." },
              ],
            },
          ],
        },
        { kind: "p", text: "Made for families split by distance, where someone abroad can lose a parent before the questions are asked." },
        {
          kind: "cards",
          cols: 3,
          items: [
            { icon: "heart", title: "Warm", text: "A family scrapbook, never software" },
            { icon: "shield", title: "Honest", text: "Every word shows where it came from" },
            { icon: "moon", title: "Quiet", text: "Safe to open in a hospital room or at a lamay" },
          ],
        },
      ],
    },
    {
      id: "concept",
      label: "Concept",
      title: "A scrapbook, a flower and a hero",
      blocks: [
        {
          kind: "cards",
          cols: 4,
          items: [
            { icon: "book", title: "The hero", text: "Himmel from Frieren, whose story begins after he is gone" },
            { icon: "sun", title: "The sky", text: "Himmel is German for sky, so the colour is sky blue" },
            { icon: "flower", title: "The flower", text: "Hand drawn, the only decoration that repeats" },
            { icon: "journal", title: "The journal", text: "No forms or feeds. You tape something in" },
          ],
        },
      ],
    },
    {
      id: "scrapbook",
      label: "Scrapbook",
      title: "Home is a table, not a menu",
      blocks: [
        {
          kind: "hotspots",
          src: "/himmel/home.png",
          alt: "Home screen: a collage of a camera, polaroids, a map, a flower, a postcard and a candle",
          caption: "Each object is the button. No tab bar.",
          spots: [
            { x: 25, y: 23, name: "Camera", goes: "captures a memory" },
            { x: 72, y: 30, name: "Polaroids", goes: "open the archive" },
            { x: 33, y: 46, name: "Map", goes: "asks today's question" },
            { x: 76, y: 58, name: "Flower", goes: "asks himmel" },
            { x: 27, y: 71, name: "Postcard", goes: "holds memories from others" },
            { x: 75, y: 80, name: "Candle", goes: "opens the memorial, for the steward only" },
          ],
        },
        { kind: "demo", phone: true, n: "01", title: "Capture", text: "Pick the cassette and answer one question at a time.", src: "/himmel/demo-capture.mp4", poster: "/himmel/demo-capture.jpg" },
        {
          kind: "cards",
          cols: 3,
          items: [
            { icon: "image", title: "Depth from paper", text: "Cut-out objects and soft shadows. Controls stay flat" },
            { icon: "pen", title: "Handwriting, briefly", text: "Titles, stickers and captions only" },
            { icon: "spark", title: "One action colour", text: "Soft sky blue. Red only while recording" },
            { icon: "chat", title: "Gentle voice", text: "Lowercase, in English and Filipino" },
            { icon: "lock", title: "Sheets over sky", text: "Sign in and consent feel set apart" },
            { icon: "check", title: "Easy to tap", text: "Targets of 64 pixels or more, never overlapping" },
          ],
        },
      ],
    },
    {
      id: "memorial",
      label: "Memorial",
      title: "A life, played back",
      blocks: [
        { kind: "p", text: "Like a Spotify Wrapped for a whole life: their memories and the ones other people share, in one recap for family, friends and loved ones." },
        {
          kind: "cards",
          cols: 3,
          items: [
            { icon: "journal", title: "Their memories", text: "Life moments, their own words and voice, recipes and lessons" },
            { icon: "people", title: "Shared by others", text: "Added by family and friends, approved first, labelled About them" },
            { icon: "heart", title: "For loved ones", text: "Opened at the lamay by QR or link, no account needed" },
          ],
        },
        { kind: "story", src: "/himmel/memorial-wrapped.html", title: "The memorial recap for a demo family, as tap-through stories", caption: "My concept for the recap, with a demo family. Tap to move, hold to pause. The live app plays a simpler scrolling version for now." },
      ],
    },
    {
      id: "system",
      label: "System",
      title: "Ink on warm paper",
      blocks: [
        {
          kind: "palette",
          items: [
            { name: "Paper", hex: "#F8F4EF", role: "Page, under a faint dot grid", weight: 44 },
            { name: "Surface", hex: "#FFFFFF", role: "Sheets, polaroids, stickers", weight: 22 },
            { name: "Paper bright", hex: "#FAF9F5", role: "Splash and torn question cards", weight: 10 },
            { name: "Ink", hex: "#2D2C28", role: "All text and icons", weight: 12 },
            { name: "Mist", hex: "#CFE0F0", role: "The one action colour", weight: 6 },
            { name: "Mist deep", hex: "#BBD4EE", role: "Pressed, selected, my own chat bubble", weight: 3 },
            { name: "Flower", hex: "#2B56C2", role: "The mark only", weight: 2 },
            { name: "Heart", hex: "#EB8A37", role: "The centre of the mark", weight: 1 },
            { name: "Record", hex: "#DD4037", role: "The live waveform while recording", weight: 1 },
            { name: "Line", hex: "#E5E5E4", role: "Chips and hairlines", weight: 0 },
          ],
        },
        {
          kind: "specimen",
          items: [
            { face: "himmel-script", name: "Homemade Apple", weights: "400", role: "Titles, stickers, captions, the wordmark", sample: "Himmel" },
            { face: "himmel-serif", name: "Newsreader", weights: "400 · italic", role: "Stories, questions, answers, consent text", sample: "I remember when" },
            { face: "himmel-sans", name: "Inter", weights: "400 · 500", role: "Headers, labels, buttons, chips", sample: "save for review" },
          ],
        },
        { kind: "h3", text: "The design doc audited my own mockups" },
        {
          kind: "stats",
          items: [
            { value: "5.8 : 1", label: "Muted ink replaced grey helper links that failed contrast" },
            { value: "3 : 1", label: "White on the soft red button was too faint, so its label is ink" },
          ],
        },
      ],
    },
    {
      id: "ai",
      label: "AI",
      title: "The AI stays in the margins",
      blocks: [
        {
          kind: "cards",
          cols: 4,
          items: [
            { icon: "journal", title: "Organise", text: "Recordings into notes that cite their source" },
            { icon: "search", title: "Find", text: "Those notes again when someone asks" },
            { icon: "pen", title: "Caption", text: "Short drafts for the memorial" },
            { icon: "ban", title: "Speak as them", text: "Never", no: true },
          ],
        },
        { kind: "demo", phone: true, n: "02", title: "Ask himmel", text: "Answers in the third person, from what was recorded.", src: "/himmel/demo-ask.mp4", poster: "/himmel/demo-ask.jpg" },
        { kind: "p", text: "I designed where the AI shows up and what each screen must admit. The team built the pipeline." },
        {
          kind: "flow",
          lanes: [
            {
              name: "Capture to archive",
              nodes: [
                { label: "Voice, text or photo", note: "On the steward's phone", tone: "data" },
                { label: "Transcribe", note: "Taglish, timestamped", tone: "model" },
                { label: "Extract", note: "Each item cites its lines", tone: "model" },
                { label: "Check", note: "Uncited items drop", tone: "rule" },
                { label: "Family review", note: "Then searchable", tone: "human" },
              ],
            },
            {
              name: "Ask himmel",
              nodes: [
                { label: "Question", note: "Role-play refused", tone: "rule" },
                { label: "Retrieve", note: "Reviewed items only", tone: "model" },
                { label: "Enough?", note: "If not, Hindi pa alam", tone: "rule" },
                { label: "Answer", note: "Cites every sentence", tone: "model" },
                { label: "Verify", note: "Uncited lines dropped", tone: "rule" },
              ],
            },
          ],
        },
        {
          kind: "cards",
          cols: 4,
          items: [
            { icon: "mic", title: "Speech", text: "Whisper large v3 on Groq" },
            { icon: "book", title: "Text", text: "gpt-oss-120b on Groq, Gemini 2.5 Flash-Lite as fallback" },
            { icon: "search", title: "Search", text: "Gemini embeddings in Postgres with pgvector" },
            { icon: "camera", title: "Photos", text: "Describes and asks. Never names a face" },
          ],
        },
      ],
    },
    {
      id: "decisions",
      label: "Decisions",
      title: "Five lines we drew",
      blocks: [
        {
          kind: "cards",
          cols: 3,
          items: [
            { icon: "ban", title: "Representation, not replica", text: "No role-play, no voice cloning" },
            { icon: "help", title: "Hindi pa alam is an answer", text: "Not yet known is never styled as an error" },
            { icon: "people", title: "Provenance never blurs", text: "From them and about them stay separate" },
            { icon: "heart", title: "No streaks, no counts", text: "No nudges, and the tribute heart has no counter" },
            { icon: "image", title: "No tab bar", text: "The collage is the navigation" },
          ],
        },
        { kind: "p", text: "The team made these together, and the design had to hold each one." },
      ],
    },
    {
      id: "screens",
      label: "Screens",
      title: "The screens",
      blocks: [
        { kind: "p", text: "All nineteen Figma mockups, in the order a family meets them. Some text is placeholder." },
        { kind: "h3", text: "Arriving" },
        {
          kind: "slots",
          items: [
            { src: "himmel/splash.png", label: "Splash", ratio: "9 / 19" },
            { src: "himmel/login.png", label: "Login", ratio: "9 / 19" },
            { src: "himmel/create-account.png", label: "Create an account", ratio: "9 / 19" },
            { src: "himmel/consent.png", label: "Consent, nothing pre-checked", ratio: "9 / 19" },
          ],
        },
        { kind: "h3", text: "Starting a story" },
        {
          kind: "slots",
          items: [
            { src: "himmel/start-their-story.png", label: "Start their story", ratio: "9 / 19" },
            { src: "himmel/home.png", label: "Home", ratio: "9 / 19" },
            { src: "himmel/capture.png", label: "Capture a memory", ratio: "9 / 19" },
            { src: "himmel/record.png", label: "Interview, question 1 of 5", ratio: "9 / 19" },
          ],
        },
        { kind: "h3", text: "Keeping memories" },
        {
          kind: "slots",
          items: [
            { src: "himmel/write-a-memory.png", label: "Write a memory", ratio: "9 / 19" },
            { src: "himmel/adding-a-photo.png", label: "Add a photo", ratio: "9 / 19" },
            { src: "himmel/archive.png", label: "Archive", ratio: "9 / 19" },
            { src: "himmel/postcards.png", label: "Postcards", ratio: "9 / 19" },
          ],
        },
        { kind: "h3", text: "Asking and choosing" },
        {
          kind: "slots",
          items: [
            { src: "himmel/ask-himmel.png", label: "Ask himmel", ratio: "9 / 19" },
            { src: "himmel/memorial.png", label: "Memorial", ratio: "9 / 19" },
            { src: "himmel/choose-memories.png", label: "Choose what to include", ratio: "9 / 19" },
            { src: "himmel/recap.png", label: "The recap", ratio: "9 / 19" },
          ],
        },
        { kind: "h3", text: "Sharing the memorial" },
        {
          kind: "slots",
          items: [
            { src: "himmel/share.png", label: "Share the memorial", ratio: "9 / 19" },
            { src: "himmel/qr.png", label: "QR code for the wake", ratio: "9 / 19" },
            { src: "himmel/thank-you.png", label: "Thank you, where the visit ends", ratio: "9 / 19" },
          ],
        },
      ],
    },
    {
      id: "result",
      label: "Result",
      title: "What exists today",
      blocks: [
        {
          kind: "stats",
          items: [
            { value: "Live", label: "Web app on a fictional demo family, MIT licensed" },
            { value: "27", label: "Written test questions the AI is held to" },
            { value: "Unit tests", label: "For guardrails such as the role-play and first-person checks" },
          ],
        },
        { kind: "p", text: "No scores or usage claims. Only a real family in a real room can test warmth and safety." },
      ],
    },
    {
      id: "next",
      label: "Next",
      title: "Where it stands",
      blocks: [
        {
          kind: "roadmap",
          items: [
            { when: "Open", title: "Reading scanned documents and PDFs" },
            { when: "Open", title: "Tuning when it says Hindi pa alam" },
            { when: "Open", title: "Renaming GUNITA, the working name, everywhere" },
            { when: "Next", title: "Try it with a family and an elder" },
          ],
        },
        { kind: "sign", text: "For stories that stay with us." },
      ],
    },
  ],
};
