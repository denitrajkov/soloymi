/**
 * Central company info. Replace every [PLACEHOLDER] here and it updates site-wide
 * (header, footer, contact page, structured data).
 */
export const site = {
  name: "SOLOYMI INC",
  legalName: "SOLOYMI INC",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.soloymi.com",
  tagline: "Reliable Freight. On Time. Every Time.",
  description:
    "SOLOYMI INC is a US trucking company providing dry van, expedited, OTR, regional, and dedicated freight services, with professional owner operators and a safety-first culture.",

  phone: "+1 708-512-4433",
  phoneHref: "tel:+17085124433",
  email: "contact@soloymidispatch.com",
  emailHref: "mailto:contact@soloymidispatch.com",
  driverEmail: "contact@soloymidispatch.com",

  address: {
    street: "15750 S Bell Rd",
    city: "Homer Glen",
    state: "IL",
    zip: "60491",
    country: "US",
  },
  /** Shown on the contact page. Replace with your full address in one line for the map query. */
  addressOneLine: "15750 S Bell Rd, Homer Glen, IL 60491",
  hours: "Mon–Fri, 7:00 AM – 7:00 PM CT",
  /** Same hours in schema.org format, for structured data. */
  hoursSchema: "Mo-Fr 07:00-19:00",

  mcNumber: "827250",
  usdotNumber: "2404651",
  coverageArea: "Midwest & Nationwide",
  equipment: "53' Dry Vans",

  /** Paste the "src" URL from Google Maps → Share → Embed a map. Leave empty to show the placeholder. */
  googleMapEmbedUrl: "https://www.google.com/maps?q=15750+S+Bell+Rd,+Homer+Glen,+IL+60491&output=embed",

  social: {
    // Add profile URLs when the accounts are ready; empty ones are skipped.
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
