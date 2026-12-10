import type { Metadata } from "next";
import { site } from "./site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
};

/** Per-page metadata with canonical URL and Open Graph / Twitter tags. */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: `${title} | ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
    },
  };
}

/** Organization + LocalBusiness structured data. Placeholders are filled from lib/site.ts. */
export function organizationJsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: site.address.country,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/images/brand/logo-color.png`,
        email: site.email,
        telephone: site.phone,
        foundingDate: site.yearFounded,
        address,
        ...(sameAs.length ? { sameAs } : {}),
        // TODO: confirm identifiers once MC / USDOT numbers are filled in
        identifier: [
          { "@type": "PropertyValue", name: "USDOT Number", value: site.usdotNumber },
          { "@type": "PropertyValue", name: "MC Number", value: site.mcNumber },
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${site.url}/#localbusiness`,
        name: site.name,
        description: site.description,
        url: site.url,
        image: `${site.url}/images/brand/logo-color.png`,
        telephone: site.phone,
        email: site.email,
        address,
        areaServed: site.coverageArea,
        openingHours: site.hours, // TODO: use schema format, e.g. "Mo-Fr 08:00-18:00"
        parentOrganization: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}
