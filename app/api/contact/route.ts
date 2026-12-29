import { NextResponse } from "next/server";
import { site } from "@/lib/site";
import { fileValue, formRules, validateForm, type FormType, type FormValues } from "@/lib/forms";

/**
 * Receives the quote request and driver application forms (multipart form data).
 * The driver application includes a CDL photo or PDF in the `cdlFile` field.
 *
 * Email delivery uses Resend (https://resend.com) through its HTTP API. Set these in
 * Vercel → Settings → Environment Variables:
 *   RESEND_API_KEY      required, the API key from Resend
 *   CONTACT_TO_EMAIL    optional, where submissions go (defaults to site.email)
 *   CONTACT_FROM_EMAIL  optional, the sender; must be on a domain verified in Resend.
 *                       Defaults to Resend's test sender, which only delivers to the email
 *                       address the Resend account was created with.
 * Without RESEND_API_KEY, submissions are only logged (Vercel → Logs) and the CDL file is not stored.
 */
async function sendEmail(opts: { subject: string; text: string; replyTo?: string; attachment: File | null }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log(`[contact] RESEND_API_KEY not set, email not sent.\n${opts.subject}\n${opts.text}`);
    return true;
  }
  const attachments = opts.attachment
    ? [{ filename: opts.attachment.name, content: Buffer.from(await opts.attachment.arrayBuffer()).toString("base64") }]
    : undefined;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || `${site.name} Website <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: opts.replyTo || undefined,
      subject: opts.subject,
      text: opts.text,
      attachments,
    }),
  });
  if (!res.ok) {
    console.error(`[contact] Resend error ${res.status}: ${await res.text()}`);
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const type = data.get("type") as FormType;
  if (type !== "quote" && type !== "driver") {
    return NextResponse.json({ message: "Unknown form." }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry
  const website = data.get("website");
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Keep only known fields: strings trimmed, files described as "name|size|type" for validation
  const values: FormValues = {};
  let attachment: File | null = null;
  for (const name of Object.keys(formRules[type])) {
    const v = data.get(name);
    if (typeof v === "string") values[name] = v.trim();
    else if (v) {
      values[name] = fileValue(v);
      if (v.size > 0) attachment = v;
    } else values[name] = "";
  }

  const errors = validateForm(type, values);
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const subject =
    type === "quote"
      ? `Quote request: ${values.pickupCity}, ${values.pickupState} → ${values.deliveryCity}, ${values.deliveryState}`
      : `Driver application: ${values.firstName} ${values.lastName}`;
  const body = Object.entries(values)
    .map(([k, v]) => {
      const label = formRules[type][k].label;
      if (formRules[type][k].kind === "file") return `${label}: ${v ? `attached (${v.split("|")[0]})` : "-"}`;
      return `${label}: ${v || "-"}`;
    })
    .join("\n");

  const sent = await sendEmail({ subject, text: body, replyTo: values.email, attachment });
  if (!sent) {
    return NextResponse.json(
      { message: `Sorry, we couldn't send your message. Please call us at ${site.phone} or email ${site.email}.` },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
