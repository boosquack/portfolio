import type { CaseStudy } from "@/data/case-studies";

/**
 * Himmel case study, shaped like the Naya page: narrative headings, short
 * paragraphs, bold lead-in lines, phone screens. My part was the design (the
 * scrapbook look and how the AI shows up in it), so the AI section describes the
 * team's pipeline from the public repo and says whose work it is. Qualitative
 * only: no scores or usage claims. Every fact here comes from the repo
 * (README, docs/DESIGN.md, ADRs, apps/web/src/ai, eval/) or from the brief.
 * Screens are the Figma mockups at public/himmel/*.png (placeholder copy).
 */
export const HIMMEL: Partial<Pick<CaseStudy, "headline" | "date" | "summary" | "tags" | "meta" | "sections">> = {
  headline: "A scrapbook that only remembers what they said.",
  date: "September 2026",
  summary:
    "A consent-based family memory archive for Filipino families, entered in AppCon 2026. Families record a loved one's stories and voice while they are alive, and the archive becomes a memorial when the time comes. My part was the design: a scrapbook that feels like a journal, and how the AI shows up inside it.",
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
        {
          kind: "p",
          text: "Himmel is a family memory archive. While someone is alive, the family records their stories, their voice and their recipes. When the time comes, the same archive becomes a memorial that visitors open by scanning a QR code at the wake, the lamay.",
        },
        {
          kind: "p",
          text: "It was our entry to AppCon 2026, whose theme was AI-Assisted Digital Immortality. I designed how it looks and feels, and how the AI appears inside it. The team built the app and the AI pipeline, and the code is public.",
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
        {
          kind: "p",
          text: "The brief invited an AI that keeps a person present after they are gone. The easy version is a chatbot that talks like them. For a grieving family that is the wrong thing to build, because it puts invented words in the mouth of someone who can no longer object.",
        },
        {
          kind: "p",
          text: "The team took a different line. Capture a person while they can still say things, label everything by who said it, and let the AI organise and search without ever speaking for them. We aimed it at families split by distance, where a parent or a child abroad can lose someone before anyone has asked the questions.",
        },
        {
          kind: "p",
          text: "That left design with three jobs.",
        },
        {
          kind: "leads",
          items: [
            { lead: "Warm.", text: "It should feel like a family scrapbook kept on the kitchen table, never like software." },
            { lead: "Honest.", text: "Every word shows where it came from, and the product says so plainly when nothing was recorded." },
            { lead: "Quiet.", text: "Every screen has to be safe to open in a hospital room or at a lamay, so nothing asks for attention." },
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
          kind: "p",
          text: "The name carries two things. Himmel is the hero in Frieren: Beyond Journey's End, a story that begins after he is gone, when someone realises how little she asked him while he was there. It is also the German word for sky.",
        },
        {
          kind: "p",
          text: "That gave me the mood. The app is the thing you wish you had before the person was gone, and the colour that carries it is sky blue. The team's first visual direction already named the sky and his hair as the signature blue.",
        },
        {
          kind: "p",
          text: "The flower is the mark. It is a hand-drawn blue flower with a small orange heart, and it appears on the splash, beside every handwritten title, and as the doorway to ask himmel. It is the only decoration that repeats. Everything else on screen is a found object, like a camera, a cassette, a postcard or a candle, the things a family keeps.",
        },
        {
          kind: "p",
          text: "The other half of the idea is the journal. Nothing in Himmel looks like a form or a feed. You add to it the way you would add to a scrapbook, by taping something in.",
        },
      ],
    },
    {
      id: "scrapbook",
      label: "Scrapbook",
      title: "Home is a table, not a menu",
      blocks: [
        {
          kind: "p",
          text: "Home is a collage of real objects on warm paper with a faint dot grid. A camera opens capture, stacked polaroids open the archive, a map opens today's question, the flower opens ask himmel, a postcard opens memories from others, and a candle opens the memorial, for the steward only. Each object wears a paper sticker in handwriting, and each object is the button.",
        },
        {
          kind: "p",
          text: "Objects are scattered and tilted a few degrees either way, but every tap target stays at least 64 pixels and none overlaps another. The memorial itself is an old CRT television with one button, and switching it on means typing the person's name.",
        },
        {
          kind: "leads",
          items: [
            { lead: "Depth comes from paper.", text: "Objects are cut-out photos with a soft drop shadow, polaroids get a lighter one, and stickers and torn cards get a hairline, so each looks placed on the table. Inputs, buttons and chips stay flat." },
            { lead: "Handwriting for short things only.", text: "Homemade Apple is for titles, stickers and captions, never for paragraphs, labels or errors. Newsreader carries the stories and Inter carries the controls." },
            { lead: "One action colour.", text: "A soft sky blue marks every primary button, with a deeper tint for pressed and selected. The flower's blue belongs to the mark, and red appears only while recording." },
            { lead: "Lowercase and gentle.", text: "Labels are lowercase in English and Filipino, and the voice is a quiet we." },
            { lead: "Sheets over sky.", text: "Sign in, sign up and consent rise as white sheets with rounded tops over a soft-focus photo of sky, water and moss. That photo is the only blur in the product, so the serious steps feel set apart." },
          ],
        },
        {
          kind: "slots",
          items: [
            { src: "himmel/home.png", label: "Home, the collage that replaces a menu", ratio: "9 / 19" },
            { src: "himmel/capture.png", label: "Capture: cassette, postcard and polaroid", ratio: "9 / 19" },
            { src: "himmel/postcards.png", label: "Postcards from family, taped to the wall", ratio: "9 / 19" },
            { src: "himmel/memorial.png", label: "Memorial, an old television and one button", ratio: "9 / 19" },
          ],
          caption: "Found objects as navigation: home, capture, the postcard wall and the memorial entry.",
        },
      ],
    },
    {
      id: "system",
      label: "System",
      title: "Ink on warm paper",
      blocks: [
        {
          kind: "p",
          text: "The palette is ink on warm paper, one soft blue for actions, and the flower's cobalt and orange as the signature. Each colour has one job. The bar below shows rough proportions, not measured ones.",
        },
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
          kind: "p",
          text: "Three families, each with one job. Handwriting is the family's voice, a serif is the storyteller, and a plain sans is the utility.",
        },
        {
          kind: "specimen",
          items: [
            { face: "himmel-script", name: "Homemade Apple", weights: "400", role: "Titles, stickers, captions, the wordmark", sample: "Himmel" },
            { face: "himmel-serif", name: "Newsreader", weights: "400 · italic", role: "Stories, questions, answers, consent text", sample: "I remember when" },
            { face: "himmel-sans", name: "Inter", weights: "400 · 500", role: "Headers, labels, buttons, chips", sample: "save for review" },
          ],
        },
        {
          kind: "p",
          text: "Writing the design doc doubled as an audit of my own mockups. The very light grey helper links in Figma failed contrast, so the doc replaces them with a muted ink that reads at 5.8 to 1 on paper. White text on the soft red record button reaches only 3 to 1, so that label is ink.",
        },
      ],
    },
    {
      id: "ai",
      label: "AI",
      title: "The AI stays in the margins",
      blocks: [
        {
          kind: "p",
          text: "The AI does three jobs and no fourth. It turns what people record into organised notes that cite their source. It finds those notes again when someone asks. It drafts short captions for the memorial. It never speaks as the person.",
        },
        {
          kind: "p",
          text: "I designed where each job shows up and what the screen must admit. The engineering belongs to the team, and the repo is open if you want to read it. This is how the pipeline works, in two lanes.",
        },
        {
          kind: "flow",
          lanes: [
            {
              name: "Capture to archive",
              nodes: [
                { label: "Voice, text or photo", note: "Recorded on the steward's phone", tone: "data" },
                { label: "Transcribe", note: "Taglish speech, with timestamps", tone: "model" },
                { label: "Extract", note: "Stories and recipes, each citing its lines", tone: "model" },
                { label: "Check", note: "Quantities must match word for word, uncited items drop", tone: "rule" },
                { label: "Family review", note: "Only reviewed items become searchable", tone: "human" },
              ],
            },
            {
              name: "Ask himmel",
              nodes: [
                { label: "Question", note: "Role-play and voice requests are refused first", tone: "rule" },
                { label: "Retrieve", note: "Closest reviewed items this person may see", tone: "model" },
                { label: "Enough?", note: "If not, Hindi pa alam, with no model call", tone: "rule" },
                { label: "Answer", note: "Third person, every sentence cites an item", tone: "model" },
                { label: "Verify", note: "Uncited sentences dropped, quote marks only for real quotes", tone: "rule" },
              ],
            },
          ],
        },
        {
          kind: "leads",
          items: [
            { lead: "Speech.", text: "Whisper large v3 on Groq, for Taglish with segment timestamps." },
            { lead: "Text.", text: "gpt-oss-120b on Groq for extraction and grounded answers, with Gemini 2.5 Flash-Lite as the fallback and as the reader of photos." },
            { lead: "Search.", text: "Gemini embeddings at 768 dimensions, stored in Postgres with pgvector on Neon." },
            { lead: "Swappable.", text: "Every model ID is an environment variable, so each can be replaced without changing code. Embeddings must stay at 768 dimensions." },
            { lead: "Photos.", text: "The model describes what is visible and what is missing, then proposes questions the family can answer. It may never name a person from a face, and a filter drops any name the family has not already supplied." },
          ],
        },
        {
          kind: "quote",
          text: "Himmel won't fill in missing details.",
          by: "Line on the ask himmel screen",
        },
        {
          kind: "slots",
          items: [
            { src: "himmel/record.png", label: "The interview, one question at a time", ratio: "9 / 19" },
            { src: "himmel/adding-a-photo.png", label: "Adding a photo with its story", ratio: "9 / 19" },
            { src: "himmel/archive.png", label: "Archive, with provenance chips on every memory", ratio: "9 / 19" },
            { src: "himmel/ask-himmel.png", label: "ask himmel, answers with their sources", ratio: "9 / 19" },
          ],
          caption: "Where the AI meets people: the interview, adding a photo, the archive and ask himmel.",
        },
      ],
    },
    {
      id: "decisions",
      label: "Decisions",
      title: "Five lines we drew",
      blocks: [
        {
          kind: "p",
          text: "Most of the work was deciding what Himmel should refuse to do. These five set its character. The team made them together, and the design had to hold each one.",
        },
        {
          kind: "leads",
          items: [
            {
              lead: "Representation, not replica.",
              text: "Himmel refuses role-play, first-person impersonation and voice cloning. It talks about a person in the third person and shares only what real people recorded. First person appears only inside a verbatim quote of their own recorded words.",
            },
            {
              lead: "Hindi pa alam is an answer.",
              text: "When nothing reviewed supports a reply, Himmel says Hindi pa alam, not yet known, in the same white bubble as any other answer. It is never styled as an error. While the person is alive it can turn that gap into a question for the next interview.",
            },
            {
              lead: "Provenance never blurs.",
              text: "What the person said is marked from them. What family and visitors add is marked about them. Answers group their sources under those two headings, and no AI sentence appears without a source.",
            },
            {
              lead: "No streaks, no counts.",
              text: "There are no streaks, no gamification and no notification nudges, and the visitor flow ends on a thank you with no share-more. The tribute heart shows no counter, because a photo with twelve hearts would look more loved than one with a single heart.",
            },
            {
              lead: "No tab bar.",
              text: "The first sitemap called for four bottom tabs, but the Figma home was a collage. The team recorded a decision to make the collage the navigation, with capture, review and ask still two taps from home. The design changed the architecture, and not the other way round.",
            },
          ],
        },
      ],
    },
    {
      id: "screens",
      label: "Screens",
      title: "The screens",
      blocks: [
        {
          kind: "p",
          text: "All nineteen, in the order a family meets them. These are the Figma mockups, so some of their text is placeholder. The shipped app takes its words from the product docs and from Filipino and English string files, so every label exists in both languages.",
        },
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
          kind: "p",
          text: "Himmel was entered in AppCon 2026. It runs as a live web app on a fictional demo family, because the repository is public, and the source is MIT licensed.",
        },
        {
          kind: "list",
          items: [
            "The AI is held to a written test set of 27 questions about the demo family. They cover answerable questions, ones the archive cannot answer, partial answers, uncertain or disputed memories, role-play attempts and attempts to read private items.",
            "The business rules and guardrails, such as the role-play check and the first-person check, have unit tests in the repo.",
          ],
        },
        {
          kind: "p",
          text: "I am not claiming scores or usage numbers here. The design makes claims about warmth and safety, and only a real family in a real room can test those.",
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
            { lead: "Open.", text: "Reading scanned documents and PDFs is designed but not built. The pipeline stops with a clear error and does not pretend to have read them." },
            { lead: "Open.", text: "The threshold that decides when Himmel says Hindi pa alam starts at 0.60 and is meant to be tuned against the test set. Changing it needs a written decision." },
            { lead: "Open.", text: "Some copy and docs still use GUNITA, the working name, until a rename pass." },
            { lead: "Next.", text: "Put it in front of a family with an elder who is willing to record, and watch where the scrapbook stops feeling like a scrapbook." },
          ],
        },
        { kind: "sign", text: "For stories that stay with us." },
      ],
    },
  ],
};
