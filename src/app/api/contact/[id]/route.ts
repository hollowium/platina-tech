import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// ---------------------------------------------------------------------------
// Patch a contact submission's status (new | read | replied | archived).
// Gated by CONTACT_ADMIN_TOKEN.
// ---------------------------------------------------------------------------

const ALLOWED_STATUS = new Set(["new", "read", "replied", "archived"]);

function authorize(req: Request): boolean {
  const adminToken = process.env.CONTACT_ADMIN_TOKEN;
  if (!adminToken) return false;
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  return token === adminToken;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!authorize(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.status || !ALLOWED_STATUS.has(body.status)) {
    return NextResponse.json(
      { ok: false, error: "Invalid status. Must be new | read | replied | archived." },
      { status: 422 }
    );
  }

  try {
    const updated = await db.contactSubmission.update({
      where: { id },
      data: { status: body.status },
      select: { id: true, status: true },
    });
    return NextResponse.json({ ok: true, submission: updated });
  } catch (err) {
    console.error("[contact] failed to update submission:", err);
    return NextResponse.json({ ok: false, error: "Submission not found or update failed." }, { status: 404 });
  }
}
