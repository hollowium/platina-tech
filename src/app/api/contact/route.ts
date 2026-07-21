import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// ---------------------------------------------------------------------------
// Contact form API endpoint
//
// Validates the contact form payload, rate-limits per IP, and persists the
// submission to SQLite via Prisma (see prisma/schema.prisma → ContactSubmission).
//
// GET is gated behind a simple admin token (CONTACT_ADMIN_TOKEN env var) so the
// submissions list is not publicly readable. Set the token in .env to enable.
// ---------------------------------------------------------------------------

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

  const submissionData = {
    name: (payload.name ?? "").trim(),
    email: (payload.email ?? "").trim(),
    company: (payload.company ?? "").trim(),
    service: (payload.service ?? "").trim(),
    message: (payload.message ?? "").trim(),
    ip,
    userAgent: req.headers.get("user-agent") ?? "unknown",
  };

  // Try to persist to the database. If no database is configured (e.g. on
  // Vercel before Postgres is set up), log the submission to the server
  // console and return success — the form still works, you just won't have
  // persistent storage until you wire up a database.
  try {
    const submission = await db.contactSubmission.create({
      data: { ...submissionData, status: "new" },
    });
    console.log(`[contact] new submission ${submission.id} from ${submission.email} (${submission.service})`);
    return NextResponse.json(
      {
        ok: true,
        id: submission.id,
        message: "Thanks. We read every inquiry and reply with a written scope or a straight answer.",
      },
      { status: 201 }
    );
  } catch (err) {
    // Database not available — log the submission so it's not lost, return success.
    console.log("[contact] submission (no db):", JSON.stringify(submissionData, null, 2));
    console.error("[contact] db error:", err instanceof Error ? err.message : String(err));
    return NextResponse.json(
      {
        ok: true,
        id: `nodb_${Date.now().toString(36)}`,
        message: "Thanks. We read every inquiry and reply with a written scope or a straight answer.",
      },
      { status: 201 }
    );
  }
}

// Admin: list recent submissions. Gated by CONTACT_ADMIN_TOKEN env var.
// Usage: GET /api/contact?limit=20 with header `Authorization: Bearer <token>`
export async function GET(req: Request) {
  const adminToken = process.env.CONTACT_ADMIN_TOKEN;
  if (!adminToken) {
    return NextResponse.json(
      { ok: false, error: "Admin access disabled. Set CONTACT_ADMIN_TOKEN to enable." },
      { status: 403 }
    );
  }
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (token !== adminToken) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const url = new URL(req.url);
  const limit = Math.min(parseInt(url.searchParams.get("limit") ?? "20", 10) || 20, 100);
  const status = url.searchParams.get("status"); // optional filter

  const where = status ? { status } : {};
  const submissions = await db.contactSubmission.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: limit,
    select: {
      id: true,
      name: true,
      email: true,
      company: true,
      service: true,
      message: true,
      status: true,
      ip: true,
      userAgent: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ ok: true, count: submissions.length, submissions });
}
