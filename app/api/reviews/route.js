import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getSupabase, getSupabaseAdmin } from "@/lib/supabase";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function GET() {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ reviews: [], configured: false });
  }

  const { data, error } = await supabase
    .from("reviews")
    .select("id, name, role, rating, message, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ reviews: [], configured: true, error: error.message }, { status: 500 });
  }

  return NextResponse.json({ reviews: data, configured: true });
}

export async function POST(request) {
  // Inserts go through the service role key (server only). The public anon key
  // can no longer insert once the "Public insert" policy is dropped.
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Reviews aren't set up yet. Add Supabase keys (see README.md)." },
      { status: 503 }
    );
  }

  // 3 reviews per IP per hour.
  const limit = rateLimit(`review:${clientIp(request)}`, { limit: 3, windowMs: 60 * 60 * 1000 });
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { name, role, rating, message, website } = body || {};

  // Honeypot: real users never fill this hidden field, bots often do.
  if (website) {
    return NextResponse.json({ ok: true }); // pretend success, drop silently
  }

  const cleanName = String(name || "").trim().slice(0, 60);
  const cleanRole = String(role || "").trim().slice(0, 60);
  const cleanMessage = String(message || "").trim().slice(0, 500);
  const cleanRating = Math.min(5, Math.max(1, Math.round(Number(rating)) || 5));

  if (!cleanName || !cleanMessage) {
    return NextResponse.json({ error: "Name and review message are required." }, { status: 400 });
  }

  const { error } = await supabase.from("reviews").insert({
    name: cleanName,
    role: cleanRole || null,
    rating: cleanRating,
    message: cleanMessage,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Rebuild the home page so the new review shows up straight away.
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
