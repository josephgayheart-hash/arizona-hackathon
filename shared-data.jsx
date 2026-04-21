// Shared workshop content + data for both directions

const WORKSHOP_1_AGENDA = [
  { time: "0:00", dur: "3 min", title: "Welcome + Orient", beat: "Set the room. Who am I, what are we making." },
  { time: "0:03", dur: "5 min", title: "What is Vibe Coding?", beat: "Define the term. Show real outputs. Demystify." },
  { time: "0:08", dur: "7 min", title: "Meet Lovable", beat: "Platform tour: chat, preview, history, deploy." },
  { time: "0:15", dur: "6 min", title: "What's Inside", beat: "React · Supabase · Auth · AI · Edge functions." },
  { time: "0:21", dur: "8 min", title: "Apps in the Wild", beat: "5 quick case studies. What worked, what didn't." },
  { time: "0:29", dur: "8 min", title: "Prompting Craft", beat: "Anatomy of a prompt. Live do's & don'ts." },
  { time: "0:37", dur: "5 min", title: "Credit Stewardship", beat: "Plan before you prompt. Budget your moves." },
  { time: "0:42", dur: "3 min", title: "Get on the Workspace", beat: "QR code, email the team, join the Pro pool." },
];

const VIBE_DEFINITION = {
  headline: "Vibe coding is software design by conversation.",
  sub: "You describe the feeling, the flow, and the function. The model writes the code. You review, redirect, refine.",
  pillars: [
    { k: "Describe", v: "Natural language, not syntax. Intent over implementation." },
    { k: "Direct", v: "Steer with feedback. 'Make it warmer.' 'Simplify this form.'" },
    { k: "Decide", v: "You're the taste. You're the editor. You ship." },
  ],
};

const LOVABLE_STACK = [
  { layer: "Frontend", tech: "React · TypeScript · Tailwind · Vite", note: "The modern default. shadcn/ui components ready to compose." },
  { layer: "Backend", tech: "Supabase — Postgres + Auth + Storage", note: "A real database, real auth, real file storage. One toggle away." },
  { layer: "AI Gateway", tech: "Lovable Cloud (Gemini, Claude, GPT)", note: "Ship AI features without managing API keys or billing." },
  { layer: "Integrations", tech: "Stripe · Resend · 20+ native hooks", note: "Payments, email, webhooks — wired by describing them." },
  { layer: "Version Control", tech: "Two-way GitHub sync", note: "Every change is a commit. Edit in Lovable or in your IDE." },
  { layer: "Deploy", tech: "One-click publish + custom domain", note: "Live URL in seconds. SSL and CDN handled." },
];

const PROMPT_BAD = `make me a study app`;

const PROMPT_GOOD = `Build a focus timer for a student studying for a biochem midterm.

CONTEXT
- User: undergrad, phone-first, studies in 25-min Pomodoro blocks
- Goal: stay off Instagram for 90 minutes

SCREENS
1. Home — big circular timer, "Start 25" button, today's streak
2. Session — timer countdown, soft desert gradient background, gentle chime at 0
3. History — last 7 days as small bars, total minutes

STYLE
- Warm, calm. Sandstone + copper accents. Serif headline, clean sans body.
- No clutter. One primary action per screen.

DATA
- Save sessions locally for now. Add Supabase later.`;

const PROMPT_ANATOMY = [
  { label: "Role / User", text: "a college student studying for a biochem midterm", why: "Grounds the model in a real person with real constraints." },
  { label: "Goal", text: "stay off Instagram for 90 minutes", why: "One clear outcome. Not a feature list — a job to be done." },
  { label: "Screens", text: "Home · Session · History", why: "Scope. Three screens beats 'a complete app.'" },
  { label: "Style", text: "Warm, calm. Sandstone + copper. Serif headline.", why: "Aesthetic direction prevents generic SaaS gradients." },
  { label: "Data", text: "Local first. Supabase later.", why: "Tells the model what NOT to build yet. Saves credits." },
];

const DOS_DONTS = [
  { kind: "do", t: "Plan before you prompt", d: "Sketch the screens on paper. Decide the data model. Know the vibe." },
  { kind: "dont", t: "Don't ask for 'an app'", d: "Ask for one screen, one flow, one feature at a time." },
  { kind: "do", t: "Show, don't just tell", d: "Paste a screenshot. Link a site. Describe a feeling." },
  { kind: "dont", t: "Don't pile fixes", d: "If it's off, revert. Re-prompt from a clean base, not a broken one." },
  { kind: "do", t: "Name your nouns", d: "'A Session has a duration, a subject, and a completed_at.' Models love schemas." },
  { kind: "dont", t: "Don't chase perfection", d: "Ship the ugly v1. Vibe-coding rewards motion." },
  { kind: "do", t: "Keep a prompt log", d: "Paste prompts that worked into a notes doc. Your future self will thank you." },
  { kind: "dont", t: "Don't forget to commit", d: "Lovable auto-saves. But pin versions you love before big changes." },
];

const APPS_IN_WILD = [
  { name: "MealMuse",          by: "AI recipe generator",         blurb: "Snap a photo of your fridge — get recipes from what's actually in there.", tag: "VISION · COOKING", hue: "sun" },
  { name: "Refetch",           by: "Open-source HN clone · 15 hrs",blurb: "A custom Hacker News alternative, built from scratch in a single afternoon.", tag: "OPEN SOURCE · NEWS", hue: "red" },
  { name: "Found My Focus",    by: "Psych-based productivity",    blurb: "A focus tool grounded in behavior science, not more notifications.",     tag: "WELLNESS", hue: "cactus" },
  { name: "Chorus",            by: "Nostr social app",            blurb: "Community fundraising on Nostr — share content and money in niche groups.", tag: "SOCIAL · PAYMENTS", hue: "rust" },
  { name: "Crash Out Diary",   by: "Non-technical founder",       blurb: "A vent-and-process journal for stress, built by someone who'd never coded.", tag: "WELLNESS", hue: "sun" },
  { name: "Defend My Base",    by: "Browser game · minutes",      blurb: "A playable tower-defense, prompted into existence in a single sitting.",  tag: "GAME", hue: "red" },
  { name: "Prompt Gridder",    by: "AI image playground",         blurb: "Natural-language prompts → high-quality image grids. A gym for prompt craft.", tag: "TOOLS · AI", hue: "night" },
  { name: "War Room Academy",  by: "Operational training",        blurb: "Teaches you to spot when AI *sounds* expert but is actually hallucinating.", tag: "EDUCATION", hue: "cactus" },
  { name: "Bengal",            by: "Python static-site gen",      blurb: "A Hugo-like SSG, vibe-coded open source. Native notebook rendering.",    tag: "DEV TOOLS", hue: "rust" },
  { name: "TTRPG Combat Tracker", by: "Tabletop assistant",       blurb: "Prompt-built backend + frontend for running combat in D&D-style games.", tag: "GAME · UTILITY", hue: "red" },
];

const CREDIT_TIPS = [
  { t: "Chat Mode is free", d: "Switch to Chat Mode to think, plan, and debug without spending a build credit. Only Default Mode costs credits." },
  { t: "Plan before you build", d: "Have Lovable draft a PRD or step-by-step plan first. One planning message saves five 'that's not what I meant' rebuilds." },
  { t: "One focused change per prompt", d: "A single clear instruction succeeds. Five bundled instructions fail on instruction #3 and burn a credit." },
  { t: "Revert, don't repair", d: "Rolling back to a working version costs zero. Patching a broken one costs three more prompts." },
  { t: "Use Visual Edit for tweaks", d: "Click-to-edit text, colors, and small style changes don't cost credits. Save the chat for structural work." },
  { t: "Add a Knowledge file", d: "Pin your stack, schema, and style rules in Project Knowledge so every prompt doesn't re-explain the world." },
];

const LOVABLE_LOOP = [
  { n: "01", t: "Describe", d: "Plain English. Who it's for, what it does, one screen at a time.", mono: "\"Build a focus timer for a student studying biochem.\"" },
  { n: "02", t: "Plan", d: "Chat Mode turns your idea into a PRD before any code is written. Free.", mono: "Chat Mode · 0 credits" },
  { n: "03", t: "Generate", d: "Default Mode builds the files, runs migrations, wires the integrations.", mono: "Default Mode · 1 credit" },
  { n: "04", t: "Preview", d: "A live, clickable URL. Visual Edit for copy and color tweaks.", mono: "localhost? no — live URL." },
  { n: "05", t: "Refine or Revert", d: "Keep the good, roll back the bad. Every version is saved as a git commit.", mono: "⌘Z works on entire apps." },
];

const CHALLENGE_THEMES = [
  { id: "onestop", t: "Centralized Digital Services", ex: "A one-stop app for holds, forms, and deadlines · A cleaner front door to the 14 portals students juggle today." },
  { id: "advising", t: "Advising & Faculty Access", ex: "Book-a-15-minute-chat with any advisor · Office-hours queue · Ask-a-professor async channel." },
  { id: "support", t: "Mentors, Friends & Community", ex: "Peer-mentor matcher · Warm-intro alumni chain · Study-buddy finder in the same class." },
  { id: "case", t: "Case Management & Comms", ex: "Track a request across departments · Know where your case actually is · Student-facing status page." },
  { id: "career", t: "Jobs & Internships", ex: "JD → tailored resume · Mock-interview coach · Internship feed filtered to your major + year." },
  { id: "academic", t: "Academic Tools", ex: "Flashcards from lecture slides · Syllabus decoder · Group-project coordinator." },
  { id: "wellness", t: "Wellness & Belonging", ex: "Mood-check ritual · Nudge to a resource before things get bad · Anonymous peer venting." },
  { id: "access", t: "Accessibility & Inclusion", ex: "Caption any campus video · Translated syllabi · Sensory-friendly spot map." },
];

const IDEA_SEEDS = [
  "A tool that helps first-gen students decode academic jargon in their syllabi.",
  "An app that matches you with a study buddy in the same class within 24 hours.",
  "A mood tracker that nudges you toward a resource before things get bad.",
  "A campus 'third place' finder — not library, not home, but good for reading.",
  "A TA-grading heatmap that shows which sections grade hardest.",
  "A commute-pooling app for students driving the same route every week.",
  "A dining-hall review app where the only review is a tray photo.",
  "A club-finder that asks 'what do you want to feel?' not 'what do you want to do?'",
  "An office-hours queue that tells you how long the wait is.",
  "A textbook resale feed filtered to next semester's required list.",
  "A caption-everything tool for lectures your prof forgot to record.",
  "A 'is this safe to eat from the fridge' app for shared housing.",
];

const CHALLENGE_RUBRIC = [
  { t: "Real pain", d: "Is the problem one you'd bet $20 another student also has this week?" },
  { t: "Thin slice", d: "Can you build the ONE screen that proves the idea in 4 hours?" },
  { t: "Usable by Sunday", d: "A stranger could open the URL and get value without you in the room." },
  { t: "Specific audience", d: "Not 'students.' Which students. Which class. Which building." },
  { t: "Shippable story", d: "Can you demo it in 90 seconds with a smile?" },
];

Object.assign(window, {
  WORKSHOP_1_AGENDA, VIBE_DEFINITION, LOVABLE_STACK, LOVABLE_LOOP,
  PROMPT_BAD, PROMPT_GOOD, PROMPT_ANATOMY,
  DOS_DONTS, APPS_IN_WILD, CREDIT_TIPS,
  CHALLENGE_THEMES, IDEA_SEEDS, CHALLENGE_RUBRIC,
});
