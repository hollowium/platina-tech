import { NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// Contact form API endpoint
//
// This is a real backend route that validates the contact form payload and
// (currently) stores it in memory. It is wired up so the frontend form does
// a real network round-trip — no silent fake-success.
//
// TODO before launch: replace the in-memory log with a real destination:
//   - persist to a database (Prisma is already installed — see /lib/db.ts),
//   - or forward to an inbox / CRM / Formspree / Slack webhook,
//   - or send an email via a transactional provider.
//
// For now, submissions are appended to an in-memory array and the array is
// readable via GET (handy for QA). A server restart wipes them.
// ---------------------------------------------------------------------------

export interface ContactSubmission {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  ip: string;
  userAgent: string;
}

// In-memory store. Cleared on server restart. Swap for Prisma/db before launch.
const submissions: ContactSubmission[] = [];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_SERVICES = new Set([
  "Website Design & Development",
  "AI Chatbot Integration",
  "Business Process Automations",
  "Blog Automation for Startups",
  "Other software / IT work",
  "Not sure yet — help me figure it out",
]);

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  message?: string;
}

function validate(payload: ContactPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const service = (payload.service ?? "").trim();
  const message = (payload.message ?? "").trim();

  if (!name) errors.name = "Please tell us your name.";
  else if (name.length > 120) errors.name = "Name is too long.";

  if (!email) errors.email = "We need an email to reply.";
  else if (!EMAIL_RE.test(email)) errors.email = "That email does not look right.";
  else if (email.length > 200) errors.email = "Email is too long.";

  if (!service) errors.service = "Pick the closest fit — it helps us route the reply.";
  else if (!ALLOWED_SERVICES.has(service)) errors.service = "That service option is not recognized.";

  if (!message) errors.message = "Tell us a little about the project.";
  else if (message.trim().length < 20) errors.message = "A bit more detail helps — at least 20 characters.";
  else if (message.length > 5000) errors.message = "Message is too long. Keep it under 5000 characters.";

  if ((payload.company ?? "").length > 200) errors.company = "Company name is too long.";

  return errors;
}

// Rate limit: simple in-memory counter per IP. 5 submissions per 10 minutes.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  hits.push(now);
  ipHits.set(ip, hits);
  return hits.length > RATE_LIMIT_MAX;
}

function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

export async function POST(req: Request) {
  let payload: ContactPayload;
  try {
    payload = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const ip = getClientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions from this address. Please try again later." },
      { status: 429 }
    );
  }

  const errors = validate(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const submission: ContactSubmission = {
    id: `cs_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    receivedAt: new Date().toISOString(),
    name: (payload.name ?? "").trim(),
    email: (payload.email ?? "").trim(),
    company: (payload.company ?? "").trim(),
    service: (payload.service ?? "").trim(),
    message: (payload.message ?? "").trim(),
    ip,
    userAgent: req.headers.get("user-agent") ?? "unknown",
  };

  submissions.push(submission);
  // Keep the in-memory store bounded.
  if (submissions.length > 500) submissions.shift();

  console.log(`[contact] new submission ${submission.id} from ${submission.email} (${submission.service})`);

  return NextResponse.json(
    {
      ok: true,
      id: submission.id,
      message: "Thanks. We read every inquiry and reply with a written scope or a straight answer.",
    },
    { status: 201 }
  );
}

// QA helper: list recent submissions. Disable in production or gate behind auth.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const limit = Math.min(parseInt(url.searchParams.get("limit") ?? "20", 10) || 20, 100);
  return NextResponse.json({
    ok: true,
    count: submissions.length,
    submissions: submissions.slice(-limit).reverse(),
  });
}
