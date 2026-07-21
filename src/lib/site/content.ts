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
  | "blog-automation";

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
  visualTheme: "browser" | "network" | "pipeline" | "feed";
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
      "A site that loads in under two seconds on a mid-range phone and ranks without a fight.",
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
];

// ---------------------------------------------------------------------------
// Trust strip stats (Section 5.2.3) — plausible, moderate, non-outlandish.
// ---------------------------------------------------------------------------
export const TRUST_STATS: { value: number; suffix: string; label: string }[] = [
  { value: 40, suffix: "+", label: "Projects shipped" },
  { value: 12, suffix: "", label: "Industries served" },
  { value: 4, suffix: " wks", label: "Avg. turnaround" },
  { value: 98, suffix: "%", label: "On-time delivery" },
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
      "We deploy, document, and stay on for 30 days of fixes. You own everything we built — code, keys, and runbooks.",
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
// Case studies (Section 8) — 4 realistic, industry-grounded. Each service is
// the hero of at least one. No fabricated real company names. No named
// testimonials. Numbers kept believable for the business size described.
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
    clientIndustry: "A boutique fitness studio chain",
    projectType: "Marketing website rebuild",
    serviceHero: "website-design",
    servicesAlso: ["ai-chatbot"],
    duration: "4 weeks",
    previewResult: "Cut page load from 6.2s to 1.1s and doubled class bookings.",
    heroTheme: "local",
    accentTint: "#3ECF8E",
    challenge:
      "The studio's old site was a 6-megabyte template on a shared host. On a phone it took six seconds to load and the class schedule was a PDF. Bookings came through DMs and phone calls, and the front desk spent two hours a day rescheduling by hand.",
    approach:
      "We rebuilt the site from scratch in hand-written HTML and CSS with a real content model for the schedule. The schedule pulls from their booking system so it never goes stale. We added a small chatbot trained on class times, pricing, and the cancellation policy so the front desk stops answering the same five questions.",
    result:
      "Page load dropped from 6.2 seconds to 1.1 seconds on a mid-range phone. Class bookings through the site doubled in the first month. The front desk reports roughly 60% fewer repetitive calls, and the chatbot hands off to a human cleanly when someone asks something it should not answer.",
    pullQuote: {
      text: "We finally stopped losing leads overnight.",
      attribution: "Studio manager, boutique fitness chain",
    },
    metrics: [
      { value: 6, suffix: ".2s \u2192 1.1s", label: "Page load time" },
      { value: 2, suffix: "x", label: "Class bookings" },
      { value: 60, suffix: "%", label: "Fewer repetitive calls" },
    ],
    visuals: [
      { caption: "Site structure before and after", kind: "wireframe" },
      { caption: "Booking flow + chatbot handoff", kind: "flow" },
    ],
  },
  {
    slug: "saas-logistics-chatbot",
    clientIndustry: "A B2B SaaS platform for logistics teams",
    projectType: "AI support chatbot integration",
    serviceHero: "ai-chatbot",
    servicesAlso: ["business-automation"],
    duration: "3 weeks",
    previewResult: "First-response time fell from 6 hours to under 90 seconds.",
    heroTheme: "saas",
    accentTint: "#7DD3FC",
    challenge:
      "The support team was three people covering a customer base across four time zones. First-response SLA was missing 30% of the time, and 70% of tickets were the same ten questions about billing, file exports, and account access. The team was burning out on copy-paste answers.",
    approach:
      "We built a retrieval pipeline over their help center, public docs, and the last two years of resolved tickets. The bot answers in their voice, cites the source doc, and routes to a human with a full transcript the moment it is unsure. We wired it into their existing help desk so agents see the same thread.",
    result:
      "First-response time dropped from an average of 6 hours to under 90 seconds. Roughly 70% of incoming tickets are resolved by the bot without a human. The support team now spends their day on the 30% of tickets that actually need a person, and SLA misses are down to under 5%.",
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
    clientIndustry: "A regional law firm",
    projectType: "Intake and document automation",
    serviceHero: "business-automation",
    servicesAlso: ["website-design"],
    duration: "3 weeks",
    previewResult: "Removed 11 hours of weekly manual intake work.",
    heroTheme: "local",
    accentTint: "#FFC93C",
    challenge:
      "New client intake was a paper form, re-typed into three systems by two different people. Conflict checks ran manually against a spreadsheet. The intake team spent eleven hours a week on data entry, and a matter once slipped through conflict check because of a typo.",
    approach:
      "We mapped the intake flow end to end before writing anything. Then we built a single web form that writes to the case management system, runs an automated conflict check against the existing client list, and routes the file to the right paralegal based on practice area. Every step is logged.",
    result:
      "Eleven hours of weekly manual intake work is gone. Conflict checks run in under a minute and never skip a name. The intake team now handles 40% more new matters per week with the same headcount, and nothing enters the system without a clear audit trail.",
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
    clientIndustry: "A DTC skincare brand",
    projectType: "Blog content automation",
    serviceHero: "blog-automation",
    servicesAlso: ["business-automation"],
    duration: "2 weeks",
    previewResult: "Publishing cadence went from 2 posts/month to 8.",
    heroTheme: "dtc",
    accentTint: "#FFD666",
    challenge:
      "The brand wanted to ship content weekly to support search and email, but the marketing team was two people and the blog had not been updated in three months. Every post was a scramble, internal linking was inconsistent, and image sourcing ate half the writing time.",
    approach:
      "We set up a content pipeline that drafts from brand briefs and ingredient research, in the brand voice, and routes every draft to a human editor with a checklist. The pipeline handles internal linking against the existing post graph, writes the meta, and queues the post in the CMS. The team edits, never writes from a blank page.",
    result:
      "Publishing cadence went from two posts a month to eight. Time-to-publish per post dropped from three days to under one. Organic search impressions on the blog grew roughly 3x over the following quarter, and the marketing team reports the blog finally feels like a system instead of a crisis.",
    pullQuote: {
      text: "The blog ships on a schedule now. We edit, we don't scramble.",
      attribution: "Marketing lead, DTC skincare brand",
    },
    metrics: [
      { value: 2, suffix: " \u2192 8/mo", label: "Posts published" },
      { value: 3, suffix: "x", label: "Search impressions" },
      { value: 1, suffix: " day", label: "Time to publish" },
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
    "We build the websites, bots, and automations that growing businesses need — and then we hand over the keys.",
  foundingStory:
    "BlackBee started the way most studios do: a few too many conversations with founders who had been burned by an agency that disappeared after launch, or a freelancer who stopped replying. We built the studio we wished those founders had hired. Small on purpose, technical by default, and honest about what we can and cannot do. We picked four service lines — websites, AI chatbots, business automations, and blog automation — because they are the four things almost every growing business needs and almost no growing business has the in-house team to build. We do not sell strategy decks. We do not subcontract the work to someone you never meet. The person who scopes the project writes the code, ships it, and stays on for the first 30 days after launch. That is the whole model.",
  approach:
    "Every engagement starts with a written scope, not a vibe. We map the problem, lock the structure, then build in small reviewable slices so you see real progress every week. We use the smallest stack that solves the problem — hand-written code over frameworks, owned infrastructure over rented platforms, and a runbook over heroics. The goal is a system you understand, not a black box you depend on us to maintain.",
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
      title: "No account manager layer",
      body:
        "You talk to the people doing the work. Decisions get made in the call, not routed through three people for sign-off.",
    },
    {
      title: "Fixed-scope, fixed-price",
      body:
        "We scope tightly and price up front. If the scope changes, we say so before we build — not on the invoice at the end.",
    },
    {
      title: "30 days of post-launch support",
      body:
        "Launch is not the finish line. We stay on for 30 days to fix the small things only real traffic surfaces.",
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
    "Tell us what you are trying to build. We reply to every serious inquiry within one business day with a written scope or a clear no.",
  email: "hello@blackbee.solutions",
  location: "Remote-first · working across US and EU time zones",
  serviceOptions: [
    "Website Design & Development",
    "AI Chatbot Integration",
    "Business Process Automations",
    "Blog Automation for Startups",
    "Not sure yet — help me figure it out",
  ] as const,
  expectations: [
    "We reply within one business day with a short written note, not a calendar link.",
    "If it is a fit, you get a fixed scope and a fixed price before any work starts.",
    "If it is not a fit, we say so directly and point you at someone who can help.",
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
  tagline: "Websites, bots, and automations that ship.",
  navGroups: [
    {
      title: "Services",
      links: [
        { label: "Website Design & Development", target: { page: "services" as PageName, anchor: "website-design" } },
        { label: "AI Chatbot Integration", target: { page: "services" as PageName, anchor: "ai-chatbot" } },
        { label: "Business Process Automations", target: { page: "services" as PageName, anchor: "business-automation" } },
        { label: "Blog Automation for Startups", target: { page: "services" as PageName, anchor: "blog-automation" } },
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
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "GitHub", href: "#" },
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
