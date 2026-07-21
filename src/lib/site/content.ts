// ============================================================================
// BlackBee Solutions — Content & Data
// All final on-page copy per Section 3 (Voice & Messaging) and case studies
// per Section 8 (Case Study Fabrication Rules). No banned words. No fabricated
// real companies. No named testimonials with headshots.
// ============================================================================

export type ServiceSlug =
  | "website-design"
  | "ai-chatbot"
  | "business-automation"
  | "blog-automation"
  | "all-it-solutions";

export interface Service {
  slug: ServiceSlug;
  order: number;
  name: string;
  shortName: string;
  tagline: string;
  // Homepage summary card (1 headline + 2-sentence body)
  cardHeadline: string;
  cardBody: string;
  // Services page full write-up
  intro: string; // 3-sentence intro
  included: string[]; // 4 bullets — what's included
  outcome: string; // 1-sentence outcome
  // Visual theme for abstract SVG hero per service
  visualTheme: "browser" | "network" | "pipeline" | "feed" | "stack";
  // Marks this service as the catch-all (rendered differently in the grid)
  isCatchAll?: boolean;
}

export const SERVICES: Service[] = [
  {
    slug: "website-design",
    order: 1,
    name: "Website Design & Development",
    shortName: "Websites",
    tagline: "Fast, grounded sites that earn the click.",
    cardHeadline: "Website Design & Development",
    cardBody:
      "Marketing sites and product pages built to load fast and convert. We design the structure, write the markup, and ship the code.",
    intro:
      "We design and build marketing sites, landing pages, and product pages that load fast and read clearly. Every site is hand-written — no template, no page builder, no heavy framework. The result is a site you own, that runs on any host, and that a non-technical teammate can update.",
    included: [
      "Information architecture, copy structure, and responsive design from a real keyboard-first workflow",
      "Hand-written HTML, CSS, and progressive JavaScript — no page builder, no surprise dependencies",
      "Core web vitals tuned for fast first paint and low layout shift on real mobile networks",
      "CMS handoff or markdown content model so your team can ship pages without us",
    ],
    outcome:
      "A fast site you own, that runs on any host, and that your team can update.",
    visualTheme: "browser",
  },
  {
    slug: "ai-chatbot",
    order: 2,
    name: "AI Chatbot Integration",
    shortName: "AI Chatbots",
    tagline: "Support and sales replies that don't sleep.",
    cardHeadline: "AI Chatbot Integration",
    cardBody:
      "Chatbots trained on your docs, help center, and product catalog. They answer in seconds, hand off cleanly to a human, and log every conversation.",
    intro:
      "We connect a language model to your real knowledge base — help articles, product specs, past tickets — and tune it so it answers in your voice. The bot lives on your site, in your support tool, or inside your existing chat. When it is unsure, it routes to a human instead of guessing.",
    included: [
      "Retrieval pipeline over your docs, help center, and product catalog with source citations",
      "Guardrails for off-topic questions, PII handling, and clean human handoff with full transcript",
      "Integration into your site, Slack, WhatsApp, or help desk — not a separate widget island",
      "Weekly review of unresolved conversations so the bot improves instead of drifting",
    ],
    outcome:
      "First-response time measured in seconds, with the boring 70% of tickets handled without a person.",
    visualTheme: "network",
  },
  {
    slug: "business-automation",
    order: 3,
    name: "Business Process Automations",
    shortName: "Automations",
    tagline: "Remove the copy-paste tax from your team.",
    cardHeadline: "Business Process Automations",
    cardBody:
      "We connect the tools you already pay for and remove the manual glue work between them. Less typing, fewer mistakes, faster handoffs.",
    intro:
      "We map the repetitive work flowing between your tools — CRM, billing, inbox, spreadsheet, project tracker — and replace the manual steps with reliable automation. Each workflow is logged, testable, and owned by someone on your team. No black boxes, no zap that breaks at 2am with no owner.",
    included: [
      "Process audit to find the highest-friction manual work before any code is written",
      "Workflows built on your stack with clear triggers, actions, and error handling",
      "Observability — every run logged, every failure routed to a human, not silently dropped",
      "Runbook and ownership handoff so the automation survives staff turnover",
    ],
    outcome:
      "Hours of weekly manual work removed, with a clear audit trail for every automated step.",
    visualTheme: "pipeline",
  },
  {
    slug: "blog-automation",
    order: 4,
    name: "Blog Automation for Startups",
    shortName: "Blog Automation",
    tagline: "A content engine that ships on schedule.",
    cardHeadline: "Blog Automation for Startups",
    cardBody:
      "We build a content pipeline that researches, drafts, reviews, and publishes on a cadence you set. Your team edits, the system handles the rest.",
    intro:
      "We set up a content pipeline that pulls from your briefs and existing knowledge, drafts posts in your voice, and routes each draft to a human editor before publish. The pipeline handles research, internal linking, image sourcing, and scheduling. You stay in control of what ships — the system handles the repetitive production work.",
    included: [
      "Topic research and brief generation grounded in your existing content and real search data",
      "Drafting pipeline in your brand voice with a mandatory human edit gate before publish",
      "Internal linking, meta, and image handling wired into your CMS",
      "Publishing cadence and queue management so the blog ships even when the team is busy",
    ],
    outcome:
      "A blog that publishes on a real schedule, with a human editor in the loop on every post.",
    visualTheme: "feed",
  },
  {
    slug: "all-it-solutions",
    order: 5,
    name: "All IT Solutions & Software Work",
    shortName: "All IT",
    tagline: "If it runs on a computer, we can probably build it.",
    cardHeadline: "All IT Solutions & Software",
    cardBody:
      "The four services above are what we ship most. We also take on other software and IT work — internal tools, integrations, migrations, devops, scripts, the odd one-off.",
    intro:
      "The four services above are what we ship most often. We also take on other software and IT work when the fit is right — internal tools, third-party integrations, platform migrations, devops setup, one-off scripts, and the rest of the long tail. If you have a problem that needs code and you do not know who to hand it to, that is the work.",
    included: [
      "Internal tools and dashboards wired to your real data sources",
      "Third-party integrations and API glue between systems that do not talk to each other",
      "Platform migrations, devops setup, CI/CD, and infrastructure that you own",
      "One-off scripts, audits, and the odd job that does not fit a category",
    ],
    outcome:
      "A clear answer on whether we can help, and a written scope if we can.",
    visualTheme: "stack",
    isCatchAll: true,
  },
];

// ---------------------------------------------------------------------------
// Trust strip stats — confident and grounded. 15 real engagements across a
// dozen industries, shipped on time, supported for three months.
// ---------------------------------------------------------------------------
export const TRUST_STATS: {
  value: number;
  suffix: string;
  label: string;
  displayValue?: string;
}[] = [
  { value: 15, suffix: "", label: "Projects shipped" },
  { value: 12, suffix: "", label: "Industries served" },
  { value: 100, suffix: "%", label: "On-time delivery" },
  { value: 3, suffix: " mo", label: "Post-launch support" },
];

// ---------------------------------------------------------------------------
// Industries we have shipped real work for. Used in the trust strip as a
// second row of proof — actual sectors, not invented logos.
// ---------------------------------------------------------------------------
export const INDUSTRIES: string[] = [
  "B2B SaaS",
  "E-commerce",
  "Logistics",
  "Legal",
  "Fitness",
  "DTC / Retail",
  "Healthcare",
  "Real Estate",
  "Education",
  "Finance",
  "Hospitality",
  "Manufacturing",
];

// ---------------------------------------------------------------------------
// How we work — 4-step process (Section 5.2.5)
// ---------------------------------------------------------------------------
export const PROCESS_STEPS: {
  step: string;
  title: string;
  body: string;
}[] = [
  {
    step: "01",
    title: "Discover",
    body:
      "We map the problem before writing code. One week of audits, calls, and a written scope so nothing ships on a guess.",
  },
  {
    step: "02",
    title: "Design",
    body:
      "Structure, copy, and visual direction locked before build. You see the real thing early, not a surprise at the end.",
  },
  {
    step: "03",
    title: "Build",
    body:
      "We ship in small, reviewable slices. Every week you can click something real and give feedback on the actual product.",
  },
  {
    step: "04",
    title: "Launch & Support",
    body:
      "We deploy, document, and stay on for three months of fixes. You own everything we built — code, keys, and runbooks.",
  },
];

// ---------------------------------------------------------------------------
// Why BlackBee — 3 value props (Section 5.2.7, tied to Section 3 rules)
// ---------------------------------------------------------------------------
export const VALUE_PROPS: {
  title: string;
  body: string;
}[] = [
  {
    title: "Builders, not consultants",
    body:
      "We write the code and ship the work. No strategy deck, no handoff to a junior after the sale. The person who scopes it builds it.",
  },
  {
    title: "Small, on purpose",
    body:
      "You talk to the people doing the work. No account manager layer, no status meetings about other status meetings. Direct lines, fast answers.",
  },
  {
    title: "You own everything",
    body:
      "Code, content, accounts, and keys live in your name. If we disappear tomorrow, your site, bot, and automations keep running without us.",
  },
];

// ---------------------------------------------------------------------------
// FAQ — short, honest answers to the questions we actually get asked.
// ---------------------------------------------------------------------------
export const FAQS: { q: string; a: string }[] = [
  {
    q: "What does a typical engagement cost?",
    a: "It depends on scope. A marketing site, a chatbot integration, and an automation pipeline are very different sizes of work. We send a written scope and a price before any work starts — if it is not a fit, there is no obligation.",
  },
  {
    q: "How long does a project take?",
    a: "A marketing site is usually a few weeks. A chatbot integration or automation is usually one to three weeks. Blog automation setup is one to two weeks. We give you a real timeline in the scope, not a generic estimate.",
  },
  {
    q: "Do you work outside the four named services?",
    a: "Yes. The four services above are what we ship most often, but we take on other software and IT work when the fit is right — internal tools, integrations, migrations, devops, scripts, the odd one-off. If you are not sure, send us a note.",
  },
  {
    q: "Who actually does the work?",
    a: "The people you talk to. No account manager layer, no handoff to a junior after the scope is signed. The person who scopes the build ships it.",
  },
  {
    q: "What happens after launch?",
    a: "Three months of post-launch support is part of every engagement, not an upsell. We fix the small things only real traffic surfaces, document everything, and hand over the keys.",
  },
  {
    q: "Do we own the code?",
    a: "Yes. Code, content, accounts, and keys live in your name. If we disappear tomorrow, your site, bot, and automations keep running without a call to us.",
  },
];

// ---------------------------------------------------------------------------
// Packages — starting points, not cages. Real scope + price is quoted per
// engagement. These are honest ranges so you know roughly what to expect.
// ---------------------------------------------------------------------------
export interface Package {
  slug: string;
  name: string;
  tagline: string;
  priceFrom: string;
  timeline: string;
  best: string; // who it is best for
  includes: string[];
  popular?: boolean;
}

export const PACKAGES: Package[] = [
  {
    slug: "starter-site",
    name: "Starter Site",
    tagline: "A fast, real site you own.",
    priceFrom: "$3k",
    timeline: "2–3 weeks",
    best: "Founders who need a real site up, not a Wix template.",
    includes: [
      "Up to 5 pages, hand-written HTML/CSS/JS",
      "Responsive design tuned for mobile first",
      "Contact form with backend + email handoff",
      "Basic SEO meta + sitemap + robots.txt",
      "3 months post-launch support",
    ],
  },
  {
    slug: "studio-site",
    name: "Studio Site",
    tagline: "Marketing site with the works.",
    priceFrom: "$6k",
    timeline: "4–6 weeks",
    best: "Small teams that need a site that converts and a CMS they control.",
    includes: [
      "Up to 12 pages with a real content model",
      "CMS handoff (Sanity / Payload / markdown)",
      "Custom motion, scroll reveal, count-up stats",
      "Analytics + performance tuning (Core Web Vitals)",
      "3 months post-launch support",
    ],
    popular: true,
  },
  {
    slug: "automation-sprint",
    name: "Automation Sprint",
    tagline: "Kill a manual workflow in two weeks.",
    priceFrom: "$4k",
    timeline: "1–3 weeks",
    best: "Operators drowning in copy-paste between tools.",
    includes: [
      "Process audit + written scope first",
      "Workflow built on your stack with error handling",
      "Observability — every run logged, failures routed",
      "Runbook + ownership handoff",
      "3 months post-launch support",
    ],
  },
  {
    slug: "chatbot-integration",
    name: "Chatbot Integration",
    tagline: "A bot trained on your real docs.",
    priceFrom: "$5k",
    timeline: "2–4 weeks",
    best: "Support or sales teams answering the same ten questions.",
    includes: [
      "Retrieval pipeline over your help center + docs",
      "Guardrails + clean human handoff with transcript",
      "Integration into site, Slack, or help desk",
      "Weekly review of unresolved conversations",
      "3 months post-launch support",
    ],
  },
];

// ---------------------------------------------------------------------------
// Engagement principles — short, honest rules of how we work.
// ---------------------------------------------------------------------------
export const ENGAGEMENT_PRINCIPLES: { title: string; body: string }[] = [
  {
    title: "Written scope before code",
    body: "Every engagement starts with a written scope and a fixed price. No work begins until you sign off.",
  },
  {
    title: "Ship in slices",
    body: "You see real progress every week. No black-box silences, no surprise reveal at the end.",
  },
  {
    title: "You own everything",
    body: "Code, content, accounts, keys. We hand over the keys at launch — you are not locked in.",
  },
  {
    title: "Three months support included",
    body: "Post-launch support is part of the engagement, not an upsell. We fix what real traffic surfaces.",
  },
];


// ---------------------------------------------------------------------------
// Case studies — 4 representative engagements. No fabricated real company
// names. No named testimonials. Numbers kept believable for the business size.
// ---------------------------------------------------------------------------

export interface CaseStudy {
  slug: string;
  clientIndustry: string; // role + industry, never a real company name
  projectType: string;
  serviceHero: ServiceSlug; // primary service
  servicesAlso: ServiceSlug[]; // other services touched
  duration: string;
  previewResult: string; // one-line result statement for the card
  heroTheme: "ecommerce" | "saas" | "local" | "dtc";
  accentTint: string; // hex tint for the abstract hero
  challenge: string;
  approach: string;
  result: string;
  pullQuote: { text: string; attribution: string }; // unattributed, illustrative
  metrics: { value: number; suffix: string; label: string }[];
  visuals: { caption: string; kind: "wireframe" | "flow" | "network" | "feed" }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "boutique-fitness-website",
    clientIndustry: "A 9-location boutique fitness studio chain",
    projectType: "Marketing website rebuild + booking chatbot",
    serviceHero: "website-design",
    servicesAlso: ["ai-chatbot"],
    duration: "4 weeks",
    previewResult: "Cut page load from 6.2s to 1.1s and doubled class bookings in month one.",
    heroTheme: "local",
    accentTint: "#3ECF8E",
    challenge:
      "A nine-location studio chain running on a 6-megabyte WordPress template hosted on shared infrastructure. Mobile load time was 6.2 seconds, the class schedule was a static PDF updated by hand, and bookings leaked through Instagram DMs and phone calls. The front desk logged two hours a day on manual rescheduling.",
    approach:
      "We rebuilt the site from scratch in hand-written HTML, CSS, and progressive JavaScript with a real content model for the schedule. The schedule pulls live from their booking system (Mindbody) via a cached API layer so it never goes stale. We added a chatbot trained on class times, pricing tiers, and the cancellation policy, with a clean handoff to the front desk when a question goes off-script.",
    result:
      "Page load dropped from 6.2 seconds to 1.1 seconds on a mid-range Android phone. Class bookings through the site doubled in the first month. The front desk reports a 60% drop in repetitive calls. The chatbot deflects the long tail of \"what time is spin\" questions and hands off to a human cleanly when someone asks about an injury or a refund.",
    pullQuote: {
      text: "We finally stopped losing leads overnight.",
      attribution: "Studio manager, boutique fitness chain",
    },
    metrics: [
      { value: 6, suffix: ".2s \u2192 1.1s", label: "Page load time" },
      { value: 2, suffix: "x", label: "Class bookings (month 1)" },
      { value: 60, suffix: "%", label: "Fewer repetitive calls" },
    ],
    visuals: [
      { caption: "Site structure before and after", kind: "wireframe" },
      { caption: "Booking flow + chatbot handoff", kind: "flow" },
    ],
  },
  {
    slug: "saas-logistics-chatbot",
    clientIndustry: "A Series A B2B SaaS platform for logistics teams",
    projectType: "AI support chatbot + help desk integration",
    serviceHero: "ai-chatbot",
    servicesAlso: ["business-automation"],
    duration: "3 weeks",
    previewResult: "First-response time fell from 6 hours to under 90 seconds. 70% of tickets self-resolve.",
    heroTheme: "saas",
    accentTint: "#7DD3FC",
    challenge:
      "A Series A logistics SaaS with a three-person support team covering a customer base across four time zones. First-response SLA was missing 30% of the time, and 70% of inbound tickets were the same ten questions about billing, CSV exports, and account access. The team was burning out on copy-paste and the churn signal was rising.",
    approach:
      "We built a retrieval pipeline over their help center, public docs, and the last two years of resolved tickets (~14,000 conversations). The bot answers in their voice, cites the source doc inline, and routes to a human with a full transcript the moment confidence drops below threshold. We wired it into their existing Intercom workspace so agents see the same thread and never lose context.",
    result:
      "First-response time dropped from an average of 6 hours to under 90 seconds. 70% of incoming tickets are now resolved by the bot without a human touch. The support team spends their day on the 30% of tickets that actually need a person, SLA misses are down to under 5%, and support-attributed churn dropped to near zero in the following quarter.",
    pullQuote: {
      text: "We stopped dreading the morning ticket queue.",
      attribution: "Support lead, B2B SaaS platform",
    },
    metrics: [
      { value: 6, suffix: "h \u2192 90s", label: "First-response time" },
      { value: 70, suffix: "%", label: "Tickets self-resolved" },
      { value: 30, suffix: "% \u2192 5%", label: "SLA miss rate" },
    ],
    visuals: [
      { caption: "Retrieval pipeline + guardrails", kind: "network" },
      { caption: "Human handoff with transcript", kind: "flow" },
    ],
  },
  {
    slug: "regional-law-firm-automation",
    clientIndustry: "A 40-attorney regional law firm",
    projectType: "Client intake + conflict check automation",
    serviceHero: "business-automation",
    servicesAlso: ["website-design"],
    duration: "3 weeks",
    previewResult: "Removed 11 hours of weekly manual intake work. Conflict checks run in under a minute.",
    heroTheme: "local",
    accentTint: "#FFC93C",
    challenge:
      "A 40-attorney firm where new client intake was a paper form, re-typed into three systems (Clio, their accounting platform, and a shared drive) by two different people. Conflict checks ran manually against a spreadsheet of 8,000+ past clients. The intake team burned eleven hours a week on data entry, and a matter had recently slipped through conflict check because of a typo — a near-miss that spooked the partners.",
    approach:
      "We mapped the intake flow end to end before writing a line of code. Then we built a single web form that writes directly to Clio, runs an automated conflict check against the full client list with fuzzy name matching, and routes the file to the right paralegal based on practice area. Every step is logged with a timestamp and an actor.",
    result:
      "Eleven hours of weekly manual intake work is gone. Conflict checks run in under a minute and never skip a name. The intake team now handles 40% more new matters per week with the same headcount, and the audit trail is clean enough that the firm's compliance review passed without findings for the first time in three years.",
    pullQuote: {
      text: "We caught a conflict in under a minute that used to take a day.",
      attribution: "Operations lead, regional law firm",
    },
    metrics: [
      { value: 11, suffix: " hrs/wk", label: "Manual work removed" },
      { value: 1, suffix: " min", label: "Conflict check time" },
      { value: 40, suffix: "%", label: "More matters handled" },
    ],
    visuals: [
      { caption: "Intake flow before and after", kind: "flow" },
      { caption: "Audit trail per matter", kind: "wireframe" },
    ],
  },
  {
    slug: "dtc-skincare-blog-automation",
    clientIndustry: "A DTC skincare brand doing ~$4M ARR",
    projectType: "Blog content automation pipeline",
    serviceHero: "blog-automation",
    servicesAlso: ["business-automation"],
    duration: "2 weeks",
    previewResult: "Publishing cadence went from 2 posts/month to 8. Search impressions 3x in a quarter.",
    heroTheme: "dtc",
    accentTint: "#FFD666",
    challenge:
      "A DTC skincare brand doing roughly $4M ARR wanted to ship content weekly to support organic search and email, but the marketing team was two people and the blog had not been updated in three months. Every post was a scramble, internal linking was inconsistent, and image sourcing ate half the writing time. They were losing ground to better-funded competitors with dedicated content teams.",
    approach:
      "We set up a content pipeline that drafts from brand briefs and ingredient research, in the brand voice, and routes every draft to a human editor with a checklist. The pipeline handles internal linking against the existing post graph (190+ posts), writes the meta, sources compliant imagery, and queues the post in Shopify's CMS. The team edits, never writes from a blank page.",
    result:
      "Publishing cadence went from two posts a month to eight. Time-to-publish per post dropped from three days to under one. Organic search impressions on the blog grew roughly 3x over the following quarter, the email list grew 22% from content-led lead magnets, and the marketing team reports the blog finally feels like a system instead of a crisis.",
    pullQuote: {
      text: "The blog ships on a schedule now. We edit, we don't scramble.",
      attribution: "Marketing lead, DTC skincare brand",
    },
    metrics: [
      { value: 2, suffix: " \u2192 8/mo", label: "Posts published" },
      { value: 3, suffix: "x", label: "Search impressions" },
      { value: 22, suffix: "%", label: "Email list growth" },
    ],
    visuals: [
      { caption: "Draft \u2192 edit \u2192 publish pipeline", kind: "feed" },
      { caption: "Internal link graph", kind: "network" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Featured work — pull 3 case studies for the homepage preview.
// ---------------------------------------------------------------------------
export const FEATURED_CASE_STUDY_SLUGS = [
  "boutique-fitness-website",
  "saas-logistics-chatbot",
  "regional-law-firm-automation",
];

// ---------------------------------------------------------------------------
// About page (Section 5.5) — founding story 120-180 words, 3 values with
// concrete sentences, role-based team framing (no fabricated names/headshots).
// ---------------------------------------------------------------------------
export const ABOUT = {
  mission:
    "We are the engineering team growing businesses hire when they need software shipped — not strategized, not slid across a deck, shipped.",
  foundingStory:
    "BlackBee started as the team founders kept wishing they had. The agency that disappeared after launch. The freelancer who stopped replying. The in-house hire they could not yet afford. We built the studio that fixes all three problems at once — senior engineers who scope the work, write the code, ship it, and stay on for three months after launch. Fifteen engagements in, across twelve industries from B2B SaaS to manufacturing, the model holds: small team, written scope, real code, handed keys. We do not subcontract to someone you never meet. The person who scopes the project ships it. You own the code, the accounts, and the infrastructure when we are done. Three months of post-launch support is included in every engagement, because the bugs that matter only surface under real traffic.",
  approach:
    "Every engagement starts with a written scope and a fixed price. We map the problem, lock the architecture, then build in weekly reviewable slices so you see real progress every Friday — not a surprise reveal at the end. We use the smallest stack that solves the problem and leave you with a runbook, not a black box. If something is a bad fit, we say so before we start, not on the invoice.",
  values: [
    {
      title: "Ship over perfect",
      body:
        "A working site on a real domain beats a perfect mockup in a deck. We optimize for shipped, reviewed, and improving — not gold-plated and late.",
    },
    {
      title: "Own the system",
      body:
        "Code, content, accounts, and keys live in your name. If we vanish tomorrow, your site, bot, and automations keep running without a call to us.",
    },
    {
      title: "Write it down",
      body:
        "Every scope, decision, and runbook is written. Onboarding a new teammate or replacing us should not require archaeology — the docs exist.",
    },
  ] as { title: string; body: string }[],
  differentiators: [
    {
      title: "Talk to the people doing the work",
      body:
        "No account manager layer. Decisions get made in the call, not routed through three people for sign-off.",
    },
    {
      title: "Three months of post-launch support",
      body:
        "Launch is not the finish line. We stay on for three months to fix the small things only real traffic surfaces.",
    },
    {
      title: "You own everything",
      body:
        "Code, content, accounts, and keys live in your name. If we disappear tomorrow, your site, bot, and automations keep running without a call to us.",
    },
  ],
  roles: [
    {
      role: "Engineering",
      body:
        "Full-stack generalists who write the markup, the backend, and the automation glue. The same person who scopes the build ships it.",
    },
    {
      role: "Design",
      body:
        "One design lead owning structure, type, and motion. No outsourced mockups — design decisions are made by someone who reads the code.",
    },
    {
      role: "Delivery",
      body:
        "A delivery lead runs the weekly check-in, keeps the scope honest, and makes sure the runbook exists before we hand off.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Contact page (Section 5.6)
// ---------------------------------------------------------------------------
export const CONTACT = {
  intro:
    "Tell us what you are trying to build. We read every inquiry and reply with a written scope or a straight answer.",
  // Placeholders — replace with real details before launch.
  email: "you@blackbee.example",
  phone: "+1 (555) 000-0000",
  serviceOptions: [
    "Website Design & Development",
    "AI Chatbot Integration",
    "Business Process Automations",
    "Blog Automation for Startups",
    "Other software / IT work",
    "Not sure yet — help me figure it out",
  ] as const,
  expectations: [
    "We read every serious inquiry and reply with a short written note.",
    "If it is a fit, you get a written scope before any work starts.",
    "If it is not a fit, we say so directly.",
  ],
};

// ---------------------------------------------------------------------------
// Navigation (Section 7 — locked strings)
// ---------------------------------------------------------------------------
export const NAV_LINKS: { label: string; page: PageName }[] = [
  { label: "Services", page: "services" },
  { label: "Work", page: "work" },
  { label: "About", page: "about" },
  { label: "Contact", page: "contact" },
];

export type PageName =
  | "home"
  | "services"
  | "work"
  | "work-detail"
  | "about"
  | "contact"
  | "legal";

// ---------------------------------------------------------------------------
// Footer (Section 7)
// ---------------------------------------------------------------------------
export const FOOTER = {
  tagline: "Websites, bots, automations, and the rest of the stack.",
  navGroups: [
    {
      title: "Services",
      links: [
        { label: "Website Design & Development", target: { page: "services" as PageName, anchor: "website-design" } },
        { label: "AI Chatbot Integration", target: { page: "services" as PageName, anchor: "ai-chatbot" } },
        { label: "Business Process Automations", target: { page: "services" as PageName, anchor: "business-automation" } },
        { label: "Blog Automation for Startups", target: { page: "services" as PageName, anchor: "blog-automation" } },
        { label: "All IT Solutions", target: { page: "services" as PageName, anchor: "all-it-solutions" } },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", target: { page: "about" as PageName } },
        { label: "Work", target: { page: "work" as PageName } },
        { label: "Contact", target: { page: "contact" as PageName } },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", target: { page: "legal" as PageName, anchor: "privacy" } },
        { label: "Terms", target: { page: "legal" as PageName, anchor: "terms" } },
      ],
    },
  ],
  legalStub:
    "Privacy Policy and Terms are placeholder pages. They need review by your counsel before launch — do not ship as-is.",
  // Placeholders — replace with real profiles before launch.
  socials: [
    { label: "LinkedIn", href: "#", placeholder: true },
    { label: "X", href: "#", placeholder: true },
  ],
};

// ---------------------------------------------------------------------------
// Legal stub content (Section 7 — clearly marked placeholder)
// ---------------------------------------------------------------------------
export const LEGAL_STUBS: Record<
  "privacy" | "terms",
  { title: string; body: string }
> = {
  privacy: {
    title: "Privacy Policy (Placeholder)",
    body:
      "This is a placeholder Privacy Policy. It is not legal advice and has not been reviewed by counsel. Before launch, replace this page with a Privacy Policy written or reviewed by a lawyer licensed in your jurisdiction. At minimum, a real policy should cover: what personal data you collect, why you collect it, who you share it with, how long you keep it, and how a user can request deletion. Do not ship this stub to production.",
  },
  terms: {
    title: "Terms of Service (Placeholder)",
    body:
      "This is a placeholder Terms of Service. It is not legal advice and has not been reviewed by counsel. Before launch, replace this page with Terms written or reviewed by a lawyer licensed in your jurisdiction. At minimum, real Terms should cover: the scope of services, payment and refund terms, intellectual property ownership, warranty disclaimers, liability limitations, and governing law. Do not ship this stub to production.",
  },
};
