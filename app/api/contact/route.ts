import { NextResponse } from "next/server";
import { formRules, validateForm, type FormType, type FormValues } from "@/lib/forms";

/**
 * Receives the quote request and driver application forms.
 *
 * TODO: connect email delivery. For example, with Resend (https://resend.com):
 *   1. npm install resend
 *   2. Add RESEND_API_KEY and CONTACT_TO_EMAIL to your Vercel environment variables
 *   3. Replace the console.log below with:
 *        const resend = new Resend(process.env.RESEND_API_KEY);
 *        await resend.emails.send({
 *          from: "SOLOYMI INC Website <website@your-domain.com>",
 *          to: process.env.CONTACT_TO_EMAIL!,
 *          replyTo: values.email,
 *          subject,
 *          text: body,
 *        });
 * Until then, submissions are only logged on the server (visible in Vercel → Logs).
 */
export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const type = payload.type as FormType;
  if (type !== "quote" && type !== "driver") {
    return NextResponse.json({ message: "Unknown form." }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Keep only known fields, as trimmed strings
  const values: FormValues = {};
  for (const name of Object.keys(formRules[type])) {
    const v = payload[name];
    values[name] = typeof v === "string" ? v.trim() : "";
  }

  const errors = validateForm(type, values);
  if (Object.keys(errors).length) {
    return NextResponse.json({ message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const subject =
    type === "quote"
      ? `Quote request: ${values.pickupCity}, ${values.pickupState} → ${values.deliveryCity}, ${values.deliveryState}`
      : `Driver application: ${values.name} (${values.state})`;
  const body = Object.entries(values)
    .map(([k, v]) => `${formRules[type][k].label}: ${v || "-"}`)
    .join("\n");

  // TODO: replace with real email sending (see comment above)
  console.log(`[contact] ${subject}\n${body}`);

  return NextResponse.json({ ok: true });
}
