import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { site } from "@/config/site";

export const runtime = "nodejs";

// Minimal in-memory sliding-window rate limit per IP. This is a single-instance
// best-effort guard, not a substitute for edge/WAF-level protection, but it stops
// naive scripted abuse without adding infrastructure to a marketing site.
const submissionsByIp = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (submissionsByIp.get(ip) ?? []).filter(
    (t) => now - t < WINDOW_MS
  );
  timestamps.push(now);
  submissionsByIp.set(ip, timestamps);
  return timestamps.length > MAX_PER_WINDOW;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid form submission.", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  // Honeypot: silently succeed so bots don't learn their submission was rejected.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const {
    name,
    phone,
    email,
    organization,
    specialty,
    claimVolume,
    subject,
    message,
    smsConsent,
  } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;

  const emailHtml = `
    <h2>New Visiflow.health inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${organization ? `<p><strong>Practice/Organization:</strong> ${escapeHtml(organization)}</p>` : ""}
    ${specialty ? `<p><strong>Specialty:</strong> ${escapeHtml(specialty)}</p>` : ""}
    ${claimVolume ? `<p><strong>Monthly Claim Volume:</strong> ${escapeHtml(claimVolume)}</p>` : ""}
    ${subject ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ""}
    <p><strong>SMS Consent:</strong> ${smsConsent ? "Yes" : "No"}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
  `;

  if (!apiKey) {
    // No secret configured — log so local/preview builds still function end to end.
    console.log("[contact] RESEND_API_KEY not set. Submission:", {
      name,
      phone,
      email,
      organization,
      specialty,
      claimVolume,
      subject,
      message,
      smsConsent,
    });
    return NextResponse.json({ ok: true });
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: `Visiflow.health <notifications@${new URL(site.url).hostname}>`,
      to: site.email,
      replyTo: email,
      subject: `New practice audit request — ${name}`,
      html: emailHtml,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return NextResponse.json(
      { error: "Unable to send message right now." },
      { status: 502 }
    );
  }
}
