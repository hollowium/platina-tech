// ============================================================================
// Platina Tech — Content & Data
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

export const SERVICE_IMAGES: Record<ServiceSlug, string> = {
  "website-design": "/images/svc-custom.jpg",
  "ai-chatbot": "/images/svc-ai.jpg",
  "business-automation": "/images/svc-automation.jpg",
  "blog-automation": "/images/svc-custom.jpg",
  "all-it-solutions": "/images/svc-automation.jpg",
};

export const CASE_IMAGES: Record<string, string> = {
  "boutique-fitness-website": "/images/case-fitness.jpg",
  "saas-logistics-chatbot": "/images/svc-ai.jpg",
  "regional-law-firm-automation": "/images/case-legal.jpg",
  "dtc-skincare-blog-automation": "/images/case-skincare.jpg",
};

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
    name: "Management Software",
    shortName: "Management Software",
    tagline: "Production, stock, billing, staff, and customer records in one system.",
    cardHeadline: "Management Software",
    cardBody:
      "Systems for industrial, enterprise, and small business operations, designed around your processes. Production, stock, billing, staff, and customer records in one place.",
    intro:
      "We design and deliver management software for industrial, enterprise, and small business operations. Every system is structured around how your teams actually work — with role-based screens, exportable reports, and clear access control.",
    included: [
      "Screens built around each operational role — floor, office, and management",
      "Production, inventory, billing, staff, and customer records in one system",
      "Exportable reports and live operational visibility without manual spreadsheets",
      "Role-based access control and team onboarding included",
    ],
    outcome:
      "A single operational system your team owns and uses every day.",
    visualTheme: "browser",
  },
  {
    slug: "ai-chatbot",
    order: 2,
    name: "AI Solutions",
    shortName: "AI Solutions",
    tagline: "Assistants and models configured on your organisation's data.",
    cardHeadline: "AI Solutions",
    cardBody:
      "AI assistants and models configured on your own documents and operational data. They answer in seconds and hand over to a person when unsure.",
    intro:
      "We configure AI assistants and models on your organisation's real documents, procedures, and data. They answer routine questions for customers or internal teams in seconds, and route uncertain cases to a person instead of guessing.",
    included: [
      "Configured directly on your organisation's files, manuals, and operational data",
      "Clear guardrails and clean handoff to a human when confidence is low",
      "Integration into your existing tools, internal portals, or customer channels",
      "Team training and ongoing refinement after launch",
    ],
    outcome:
      "Routine questions handled in seconds, freeing staff for higher-value work.",
    visualTheme: "network",
  },
  {
    slug: "business-automation",
    order: 3,
    name: "Process Automation",
    shortName: "Automation",
    tagline: "Rule-based and AI-driven workflows for recurring tasks.",
    cardHeadline: "Process Automation",
    cardBody:
      "Rule-based and AI-driven workflows that eliminate repetitive manual steps. Invoices, reminders, data entry, and scheduled reports run reliably on their own.",
    intro:
      "We identify where your team is losing hours to repetitive manual work — copying data between tools, typing invoices from order notes, sending follow-ups — and replace those steps with reliable, auditable automation.",
    included: [
      "Workflows for invoicing, reminders, follow-ups, and scheduled reporting",
      "Data moved cleanly between existing tools with validation and error handling",
      "Audit trails so every automated run is logged and traceable",
      "Clear documentation and ownership handoff to your team",
    ],
    outcome:
      "Up to 3 hours saved per day on recurring operational tasks.",
    visualTheme: "pipeline",
  },
  {
    slug: "blog-automation",
    order: 4,
    name: "Custom Software",
    shortName: "Custom Software",
    tagline: "Tailored applications and software stacks built for your teams.",
    cardHeadline: "Custom Software",
    cardBody:
      "Tailored web, desktop, and mobile applications built for the way your team already works. Connects cleanly to your existing tools.",
    intro:
      "When off-the-shelf software forces your team into workarounds, we build custom applications tailored to your exact workflow. Every system is scoped in writing before development begins, with early working builds for your team to review.",
    included: [
      "Web, desktop, or mobile applications designed around your workflow",
      "Clean integrations with your existing databases, ERPs, and third-party tools",
      "Iterative delivery with early working software to guide refinements",
      "Post-launch support, maintenance, and changes as your needs evolve",
    ],
    outcome:
      "Software built for your business, owned by you, and supported after launch.",
    visualTheme: "feed",
  },
  {
    slug: "all-it-solutions",
    order: 5,
    name: "Hardware & Deployment",
    shortName: "Hardware",
    tagline: "Selection and deployment of the hardware your software requires.",
    cardHeadline: "Hardware & Deployment",
    cardBody:
      "Selection, sourcing, installation, and configuration of the devices your software requires — so software and hardware work together from day one.",
    intro:
      "Software on the shop floor, warehouse, or office often depends on reliable hardware. We handle selection, sourcing, installation, and connection to your software stack so you have one accountable partner end to end.",
    included: [
      "Hardware selection and sourcing matched to your operational environment",
      "On-site or guided installation and network configuration",
      "Direct connection and testing with your management and automation software",
      "Single-partner support for both software and supporting devices",
    ],
    outcome:
      "One partner for software, AI, automation, and the hardware that runs it.",
    visualTheme: "stack",
    isCatchAll: true,
  },
];

// ---------------------------------------------------------------------------
// Trust strip stats — confident, grounded, impressive.
// ---------------------------------------------------------------------------
export const TRUST_STATS: {
  value: number;
  suffix: string;
  label: string;
  displayValue?: string;
}[] = [
  { value: 26, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: " hrs", label: "Saved per day" },
  { value: 100, suffix: "%", label: "Written scope & pricing" },
  { value: 1, suffix: "", label: "Partner for software, AI & hardware", displayValue: "One" },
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
// Why Platina Tech — 3 value props.
// ---------------------------------------------------------------------------
export const VALUE_PROPS: {
  title: string;
  body: string;
}[] = [
  {
    title: "Builders, not consultants",
    body:
      "We write the code and ship the work. No strategy deck, no slideware, no handoff to someone you never met after the contract is signed.",
  },
  {
    title: "Ship, then support",
    body:
      "Launch is not the finish line. Three months of post-launch support is built into every engagement — the bugs that matter only surface under real traffic.",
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
    q: "How long does a project take?",
    a: "A marketing site ships in a few weeks. A chatbot integration or automation usually takes one to three weeks. Blog automation setup takes one to two weeks. We give you a real timeline in the written scope, not a generic estimate.",
  },
  {
    q: "Do you work outside the four named services?",
    a: "Yes. The four services above are what we ship most often, but we take on other software and IT work when the fit is right — internal tools, integrations, migrations, devops, scripts, the odd one-off. If you are not sure, send us a note.",
  },
  {
    q: "What happens after launch?",
    a: "Three months of post-launch support is part of every engagement, not an upsell. We fix the small things only real traffic surfaces, document everything, and hand over the keys.",
  },
  {
    q: "Do we own the code?",
    a: "Yes. Code, content, accounts, and keys live in your name. If we disappear tomorrow, your site, bot, and automations keep running without a call to us.",
  },
  {
    q: "What does a typical engagement look like?",
    a: "Every engagement starts with a written scope. We map the problem, lock the architecture, then build in weekly reviewable slices so you see real progress every week. We deploy, document, and stay on for three months of fixes.",
  },
];

// ---------------------------------------------------------------------------
// Engagement principles — short rules of how we work.
// ---------------------------------------------------------------------------
export const ENGAGEMENT_PRINCIPLES: { title: string; body: string }[] = [
  {
    title: "Written scope before code",
    body: "Every engagement starts with a written scope. No work begins until you sign off.",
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
    "Platina Tech is a software company delivering management software, AI solutions, and process automation for industrial, enterprise, and small business clients, together with the supporting hardware. Our priority is returning valuable time to your teams by starting with the process that currently demands the most manual effort. Twenty-six-plus engagements in, the model holds: written scope and transparent pricing before development begins, early working software to guide refinements, and clear updates that require no technical background. We deploy the solution, train your team, and support you after launch.",
  approach:
    "Every engagement starts with a written scope. We map the problem, lock the architecture, then build in weekly reviewable slices so you see real progress every Friday — not a surprise reveal at the end. We use the smallest stack that solves the problem and leave you with a runbook, not a black box. If something is a bad fit, we say so before we start, not on the invoice.",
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
      title: "Direct access to the build team",
      body:
        "No account manager layer, no routed sign-offs. Decisions get made in the call with the people writing the code.",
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
        "Full-stack engineers who write the markup, the backend, and the automation glue. The same people who scope the build ship it.",
    },
    {
      role: "Design",
      body:
        "Design owning structure, type, and motion. No outsourced mockups — design decisions are made by someone who reads the code.",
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
    "Tell us which process you would like to improve. We read every inquiry and reply with a written scope or a straight answer.",
  // Placeholders — replace with real details before launch.
  email: "hello@example.com",
  phones: ["+00 00000 00000"],
  linkedin: "https://www.linkedin.com",
  x: "https://x.com",
  serviceOptions: [
    "Management Software",
    "AI Solutions",
    "Process Automation",
    "Custom Software",
    "Hardware & Deployment",
    "Not sure yet — help me figure it out",
  ] as const,
  expectations: [
    "We read every serious inquiry and reply with a short written note.",
    "If it is a fit, you get a written scope and price before any work starts.",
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
  tagline: "Management software, AI solutions, automation, custom software, and hardware.",
  navGroups: [
    {
      title: "Services",
      links: [
        { label: "Management Software", target: { page: "services" as PageName, anchor: "website-design" } },
        { label: "AI Solutions", target: { page: "services" as PageName, anchor: "ai-chatbot" } },
        { label: "Process Automation", target: { page: "services" as PageName, anchor: "business-automation" } },
        { label: "Custom Software", target: { page: "services" as PageName, anchor: "blog-automation" } },
        { label: "Hardware & Deployment", target: { page: "services" as PageName, anchor: "all-it-solutions" } },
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
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "X", href: "https://x.com" },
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
