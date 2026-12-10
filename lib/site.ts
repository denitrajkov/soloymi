/**
 * Central company info. Replace every [PLACEHOLDER] here and it updates site-wide
 * (header, footer, contact page, structured data).
 */
export const site = {
  name: "SOLOYMI INC",
  legalName: "SOLOYMI INC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // TODO: set NEXT_PUBLIC_SITE_URL
  tagline: "Reliable Freight. On Time. Every Time.",
  description:
    "SOLOYMI INC is a US trucking company providing dry van, expedited, OTR, regional, and dedicated freight services, with professional CDL drivers and a safety-first culture.",

  phone: "[PHONE]",
  // TODO: replace with the real number in E.164 format, e.g. "+15555550123"
  phoneHref: "tel:+10000000000",
  email: "[EMAIL]",
  // TODO: replace with the real address, e.g. "mailto:dispatch@yourdomain.com"
  emailHref: "mailto:info@example.com",
  driverEmail: "[DRIVER RECRUITING EMAIL]",

  address: {
    street: "[STREET ADDRESS]",
    city: "[CITY]",
    state: "[STATE]",
    zip: "[ZIP]",
    country: "US",
  },
  /** Shown on the contact page. Replace with your full address in one line for the map query. */
  addressOneLine: "[ADDRESS]",
  hours: "[BUSINESS HOURS]",

  mcNumber: "[MC NUMBER]",
  usdotNumber: "[USDOT NUMBER]",
  yearFounded: "[YEAR FOUNDED]",
  fleetSize: "[FLEET SIZE]",
  coverageArea: "[COVERAGE AREA]",

  /** Paste the "src" URL from Google Maps → Share → Embed a map. Leave empty to show the placeholder. */
  googleMapEmbedUrl: "",

  social: {
    // TODO: add profile URLs or remove
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/drivers", label: "Drivers" },
  { href: "/safety", label: "Safety" },
  { href: "/contact", label: "Contact" },
] as const;

/** True while a value is still an unfilled [PLACEHOLDER]. */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());
