/** Shared form definitions + validation, used by the browser forms and by app/api/contact/route.ts. */

export const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS",
  "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC",
  "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
] as const;

export const FREIGHT_TYPES = [
  "Dry Van (FTL)",
  "Expedited",
  "OTR / Long Haul",
  "Regional",
  "Dedicated Lane",
  "Other",
] as const;

export const CDL_EXPERIENCE = [
  "Less than 1 year",
  "1 year",
  "2 years",
  "3–5 years",
  "6–10 years",
  "More than 10 years",
] as const;

export type FormType = "quote" | "driver";
export type FormValues = Record<string, string>;
export type FormErrors = Record<string, string>;

type Rule = {
  label: string;
  required?: boolean;
  max?: number;
  kind?: "email" | "phone" | "number" | "date" | "state" | "checkbox" | "file";
  oneOf?: readonly string[];
};

const quoteRules: Record<string, Rule> = {
  company: { label: "Company", required: true, max: 120 },
  contactName: { label: "Contact name", required: true, max: 100 },
  email: { label: "Email", required: true, kind: "email", max: 160 },
  phone: { label: "Phone", required: true, kind: "phone" },
  pickupCity: { label: "Pickup city", required: true, max: 80 },
  pickupState: { label: "Pickup state", required: true, kind: "state" },
  deliveryCity: { label: "Delivery city", required: true, max: 80 },
  deliveryState: { label: "Delivery state", required: true, kind: "state" },
  freightType: { label: "Freight type", required: true, oneOf: FREIGHT_TYPES },
  weight: { label: "Weight", required: true, kind: "number" },
  pickupDate: { label: "Pickup date", required: true, kind: "date" },
  notes: { label: "Notes", max: 2000 },
};

const driverRules: Record<string, Rule> = {
  firstName: { label: "First name", required: true, max: 60 },
  lastName: { label: "Last name", required: true, max: 60 },
  phone: { label: "Phone", required: true, kind: "phone" },
  email: { label: "Email", required: true, kind: "email", max: 160 },
  cdlYears: { label: "Driving experience", required: true, oneOf: CDL_EXPERIENCE },
  cdlFile: { label: "CDL", required: true, kind: "file" },
  consent: { label: "Consent", required: true, kind: "checkbox" },
};

/**
 * CDL upload limits. Vercel rejects request bodies over 4.5 MB, so keep the file under that.
 * For a file input, the form value checked by validateField is "name|size|type".
 */
export const CDL_FILE = {
  maxBytes: 4 * 1024 * 1024,
  types: ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"],
  accept: ".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif,application/pdf,image/*",
} as const;

export function fileValue(file: File | null | undefined): string {
  return file && file.size > 0 ? `${file.name}|${file.size}|${file.type}` : "";
}

export const formRules: Record<FormType, Record<string, Rule>> = {
  quote: quoteRules,
  driver: driverRules,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(rule: Rule, raw: string | undefined): string | null {
  const value = (raw ?? "").trim();
  if (rule.kind === "checkbox") {
    return rule.required && value !== "on" && value !== "true" ? "Please check this box to continue." : null;
  }
  if (rule.kind === "file") {
    if (!value) return rule.required ? `Please attach a photo or PDF of your ${rule.label}.` : null;
    const [, size, type] = value.split("|");
    const name = value.split("|")[0].toLowerCase();
    const okType =
      (CDL_FILE.types as readonly string[]).includes(type) || /\.(pdf|jpe?g|png|webp|heic|heif)$/.test(name);
    if (!okType) return "Upload a PDF or an image (JPG, PNG, HEIC).";
    if (Number(size) > CDL_FILE.maxBytes) return "The file is too large. Please keep it under 4 MB.";
    return null;
  }
  if (!value) return rule.required ? `${rule.label} is required.` : null;
  if (rule.max && value.length > rule.max) return `${rule.label} must be ${rule.max} characters or fewer.`;

  switch (rule.kind) {
    case "email":
      if (!EMAIL_RE.test(value)) return "Enter a valid email address.";
      break;
    case "phone": {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 11) return "Enter a valid 10-digit US phone number.";
      break;
    }
    case "number": {
      const n = Number(value.replace(/[,\s]/g, "").replace(/lbs?\.?$/i, ""));
      if (!Number.isFinite(n) || n <= 0) return "Enter the weight in pounds, e.g. 42000.";
      if (n > 200000) return "Please double-check the weight (in pounds).";
      break;
    }
    case "date":
      if (Number.isNaN(Date.parse(value))) return "Enter a valid date.";
      break;
    case "state":
      if (!(US_STATES as readonly string[]).includes(value)) return "Select a state.";
      break;
  }
  if (rule.oneOf && !rule.oneOf.includes(value)) return `Select a ${rule.label.toLowerCase()}.`;
  return null;
}

export function validateForm(type: FormType, values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const [name, rule] of Object.entries(formRules[type])) {
    const err = validateField(rule, values[name]);
    if (err) errors[name] = err;
  }
  return errors;
}
