// ============================================================================
// Platina Tech — Content & Data
// All on-page copy, services, case studies, FAQs, contact details, footer
// links, and legal documents live in this file.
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
// How we work — 4-step process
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
// Why Platina Tech — 3 value props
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
// Case studies — four client engagements described by role and industry.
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
  pullQuote: { text: string; attribution: string };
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
// About page — mission, values, roles, and differentiators.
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
// Contact page
// ---------------------------------------------------------------------------
export const CONTACT = {
  intro:
    "Tell us which process you would like to improve. We read every inquiry and reply with a written scope or a straight answer.",
  email: "credulatech@gmail.com",
  phones: [
    { label: "+91 63806 69869", href: "tel:6380669869" },
    { label: "+91 75388 23813", href: "tel:7538823813" },
  ],
  linkedin: "https://www.linkedin.com/in/blackbeetechsolutions",
  x: "https://x.com/BlackBeeTechSol",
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
// Navigation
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
// Footer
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
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/blackbeetechsolutions" },
    { label: "X", href: "https://x.com/BlackBeeTechSol" },
  ],
};

// ---------------------------------------------------------------------------
// Legal pages
// ---------------------------------------------------------------------------
export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export const LEGAL_DOCS: Record<
  "privacy" | "terms",
  { title: string; updated: string; sections: LegalSection[] }
> = {
  privacy: {
    title: "Privacy Policy",
    updated: "December 29, 2026",
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "When you submit the contact form on this site, we collect the details you choose to provide: your name, email address, company name (optional), the service you are interested in, and your message. We also receive basic technical information that browsers send automatically, such as your IP address and user agent, in our server logs.",
          "We do not use advertising trackers or sell personal information.",
        ],
      },
      {
        heading: "How we use your information",
        paragraphs: [
          "We use the information you submit to read and respond to your inquiry, prepare a written scope or proposal if there is a fit, and keep a record of our correspondence. Server logs are used only to keep the site secure and reliable.",
        ],
      },
      {
        heading: "How we store and share information",
        paragraphs: [
          "Contact submissions are stored in a database and may be accessible to the Platina Tech team members who handle your inquiry. We share personal information only with service providers that host the site and database on our behalf, or when required by law. We do not sell or rent personal information to third parties.",
        ],
      },
      {
        heading: "How long we keep information",
        paragraphs: [
          "We keep contact submissions for as long as needed to respond to your inquiry and maintain our business records, after which we delete or anonymize them. You may ask us to delete your inquiry sooner.",
        ],
      },
      {
        heading: "Your choices and rights",
        paragraphs: [
          "You can request a copy of the information we hold about you, ask us to correct it, or ask us to delete it by emailing credulatech@gmail.com. We will respond within a reasonable time. Depending on where you live, you may have additional rights under local data protection law.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We use reasonable technical and organizational measures to protect the information you share with us. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The date at the top of this page shows when it was last revised. If you have questions about this policy, contact us at credulatech@gmail.com.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "December 29, 2026",
    sections: [
      {
        heading: "Scope of services",
        paragraphs: [
          "Platina Tech provides software design, development, AI, automation, and related hardware deployment services. Each engagement is defined by a written proposal or statement of work that describes the deliverables, timeline, milestones, and price. If a proposal and these Terms conflict, the proposal controls for that engagement.",
        ],
      },
      {
        heading: "Fees and payment",
        paragraphs: [
          "Fees, payment schedule, and any refund terms are set out in your written proposal. Invoices are due as stated in the proposal. We may pause work if an invoice remains unpaid, and we will tell you before doing so.",
        ],
      },
      {
        heading: "Client responsibilities",
        paragraphs: [
          "You agree to provide timely access to the people, accounts, data, and decisions we need to do the work. Delays in providing these may shift the timeline. You are responsible for the accuracy and lawful use of any data or content you provide to us.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "Upon full payment of the fees for an engagement, you own the custom code, content, and deliverables created specifically for you, along with the accounts and keys set up in your name. Platina Tech retains ownership of its pre-existing tools, templates, and know-how, and grants you a license to use them as part of the delivered work.",
        ],
      },
      {
        heading: "Confidentiality",
        paragraphs: [
          "Each party will keep the other's non-public business information confidential and use it only to perform or receive services under the engagement.",
        ],
      },
      {
        heading: "Warranties and disclaimers",
        paragraphs: [
          "We will perform services with reasonable skill and care. Except as expressly stated in a proposal, the site and our services are provided \"as is\" without other warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that any software will be error-free or uninterrupted.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the fullest extent permitted by law, neither party is liable for indirect, incidental, special, or consequential damages, or for lost profits or lost data. Our total liability under an engagement is limited to the fees you paid us for that engagement in the twelve months before the claim arose.",
        ],
      },
      {
        heading: "Termination",
        paragraphs: [
          "Either party may terminate an engagement with written notice if the other materially breaches these Terms or the proposal and does not cure the breach within thirty days. You agree to pay for work performed and expenses incurred through the termination date.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These Terms are governed by the laws of India, without regard to its conflict-of-law rules. Any dispute will be subject to the exclusive jurisdiction of the courts located in India, and both parties consent to that jurisdiction.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about these Terms can be sent to credulatech@gmail.com.",
        ],
      },
    ],
  },
};
