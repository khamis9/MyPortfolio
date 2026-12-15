import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { sendInquiryEmail } from "@/lib/email";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "The contact form isn't set up yet. Add Supabase keys (see README.md)." },
      { status: 503 }
    );
  }

  // 5 inquiries per IP per hour.
  const limit = rateLimit(`inquiry:${clientIp(request)}`, { limit: 5, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { name, email, company, message, website } = body || {};

  // Honeypot: real users never fill this hidden field, bots often do.
  if (website) {
    return NextResponse.json({ ok: true }); // pretend success, drop silently
  }

  const cleanName = String(name || "").trim().slice(0, 60);
  const cleanEmail = String(email || "").trim().slice(0, 120);
  const cleanCompany = String(company || "").trim().slice(0, 60);
  const cleanMessage = String(message || "").trim().slice(0, 1000);

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(cleanEmail)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const { error } = await supabase.from("inquiries").insert({
    name: cleanName,
    email: cleanEmail,
    company: cleanCompany || null,
    message: cleanMessage,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Saved. Now email it to the owner; a mail failure doesn't fail the request.
  await sendInquiryEmail({
    name: cleanName,
    email: cleanEmail,
    company: cleanCompany,
    message: cleanMessage,
  });

  return NextResponse.json({ ok: true });
}
