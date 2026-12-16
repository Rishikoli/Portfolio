import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please include a short message (at least 10 characters)." },
        { status: 400 }
      );
    }

    // Optional Resend integration when RESEND_API_KEY is configured in deployment
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";
      const toEmail =
        process.env.CONTACT_TO_EMAIL?.trim() || "1983rishikesh@gmail.com";

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${name}${company ? ` (${company})` : ""} — Software Engineer Inquiry`,
          text: `From: ${name} <${email}>\nCompany/Role: ${company || "Not specified"}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        console.error("[portfolio-contact] Resend rejected request:", res.status, errBody);
        return NextResponse.json(
          {
            ok: false,
            error: "Email relay unavailable right now. Please use the direct email button below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveredVia: "resend",
        receivedAt: new Date().toISOString(),
      });
    }

    // Without an external mail provider key, log server-side and confirm local capture
    console.info("[portfolio-contact]", {
      name,
      email,
      company,
      messageLength: message.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      deliveredVia: "logged",
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
