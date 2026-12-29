import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";

export const runtime = "nodejs";

const DEFAULT_TO_EMAIL = "tn.sshivabhandari@gmail.com";

function cleanString(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_body", message: "Invalid request body." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, code: "invalid_body", message: "Invalid request body." },
      { status: 400 },
    );
  }

  const raw = body as Record<string, unknown>;

  // Silently accept honeypot submissions so bots do not retry.
  if (typeof raw.company === "string" && raw.company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const payload: ContactPayload = {
    name: cleanString(raw.name, 200),
    email: cleanString(raw.email, 320),
    subject: cleanString(raw.subject, 300).replace(/[\r\n]+/g, " "),
    message: cleanString(raw.message, 10000),
  };

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation",
        message: "Please check the highlighted fields and try again.",
        errors,
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;

  // No email provider configured: the client falls back to a pre-filled mail draft.
  // This is a normal draft-mode outcome, so it returns 200 rather than an error status.
  if (!apiKey || !from) {
    return NextResponse.json({
      ok: false,
      code: "not_configured",
      message: "Online message delivery is not configured yet.",
    });
  }

  const text = [
    "New message from the portfolio contact form",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    payload.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject: `Portfolio enquiry: ${payload.subject}`,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Contact email delivery failed with status", response.status);
      return NextResponse.json(
        {
          ok: false,
          code: "delivery_failed",
          message:
            "The email service could not deliver the message. Please email Shiva directly instead.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact email delivery error", error);
    return NextResponse.json(
      {
        ok: false,
        code: "delivery_failed",
        message:
          "The email service could not be reached. Please email Shiva directly instead.",
      },
      { status: 502 },
    );
  }
}
