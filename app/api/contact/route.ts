import { NextResponse } from "next/server";
import { fileValue, formRules, validateForm, type FormType, type FormValues } from "@/lib/forms";

/**
 * Receives the quote request and driver application forms (multipart form data).
 * The driver application includes a CDL photo or PDF in the `cdlFile` field.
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
 *          attachments: attachment
 *            ? [{ filename: attachment.name, content: Buffer.from(await attachment.arrayBuffer()) }]
 *            : undefined,
 *        });
 * Until then, submissions are only logged on the server (visible in Vercel → Logs) and the
 * CDL file is NOT stored anywhere.
 */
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

  // TODO: replace with real email sending (see comment above)
  console.log(`[contact] ${subject}\n${body}${attachment ? `\n(attachment: ${attachment.size} bytes)` : ""}`);

  return NextResponse.json({ ok: true });
}
