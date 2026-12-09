import { NextResponse } from "next/server";
import { site } from "@/lib/site";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(payload: ContactPayload) {
  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";
  const subject = payload.subject?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (name.length < 2 || name.length > 120) {
    return "Please enter your full name.";
  }
  if (!emailPattern.test(email) || email.length > 254) {
    return "Please enter a valid email address.";
  }
  if (phone.length > 40) {
    return "Phone number is too long.";
  }
  if (subject.length < 3 || subject.length > 160) {
    return "Please enter a subject (3–160 characters).";
  }
  if (message.length < 10 || message.length > 5000) {
    return "Please enter a message (at least 10 characters).";
  }

  return null;
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const validationError = validate(payload);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO ?? site.email;

  if (resendKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_EMAIL_FROM ??
          `B4A ADMARK Website <onboarding@resend.dev>`,
        to: [to],
        reply_to: payload.email,
        subject: `[B4A ADMARK] ${payload.subject}`,
        text: [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone || "—"}`,
          "",
          payload.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            "Message delivery failed on the server. Please email us directly while we fix this.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "b4aadmark.com",
        ...payload,
        receivedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            "Message delivery failed on the server. Please email us directly while we fix this.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    {
      error: `Online delivery is not configured yet. Please email ${site.email} or call ${site.phone}.`,
    },
    { status: 503 },
  );
}