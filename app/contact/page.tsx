import { Clock, Mail, MapPin, Phone } from "lucide-react";
import QuoteForm from "@/components/forms/QuoteForm";
import Reveal from "@/components/Reveal";
import { Container, PageHero } from "@/components/ui";
import { pageHeroImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us & Get a Freight Quote",
  description:
    "Request a freight quote from SOLOYMI INC. Share your pickup, delivery, and load details, or call our dispatch team directly.",
  path: "/contact",
});

const contactItems = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: site.emailHref },
  { icon: MapPin, label: "Address", value: site.addressOneLine },
  { icon: Clock, label: "Office hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.contact}
        eyebrow="Contact · Get a Quote"
        title="Let's move your freight"
        intro="Send us your shipment details and we'll get back to you with pricing and availability. Need an answer right now? Give us a call."
      />

      <section className="py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Contact details */}
          <aside className="lg:col-span-4">
            <Reveal className="space-y-4">
              <h2 className="text-2xl">Contact information</h2>
              <ul className="space-y-3">
                {contactItems.map((item) => {
                  const inner = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-md bg-charcoal text-brand">
                        <item.icon className="size-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-graphite">{item.label}</span>
                        <span className="block font-semibold break-words text-charcoal">{item.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="flex items-center gap-4 rounded-lg border border-black/10 p-4 transition-colors hover:border-brand"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 rounded-lg border border-black/10 p-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <dl className="rounded-lg bg-mist p-5 text-sm">
                <div className="flex justify-between gap-4 py-1">
                  <dt className="text-graphite">USDOT #</dt>
                  <dd className="font-semibold">{site.usdotNumber}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1">
                  <dt className="text-graphite">MC #</dt>
                  <dd className="font-semibold">{site.mcNumber}</dd>
                </div>
              </dl>
            </Reveal>
          </aside>

          {/* Quote form */}
          <div id="quote" className="lg:col-span-8">
            <Reveal className="rounded-xl border border-black/10 bg-white p-6 shadow-lg sm:p-10">
              <h2 className="text-3xl">Request a freight quote</h2>
              <p className="mt-2 mb-8 text-graphite">
                Fields marked <span className="text-red-700">*</span> are required. The more detail you share, the
                faster and more accurate your quote.
              </p>
              <QuoteForm />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section aria-label="Map" className="bg-mist">
        {site.googleMapEmbedUrl ? (
          <iframe
            title={`Map showing ${site.name} location`}
            src={site.googleMapEmbedUrl}
            className="block h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          // Placeholder until site.googleMapEmbedUrl is set in lib/site.ts
          <div className="speed-texture relative grid h-[360px] place-items-center bg-charcoal px-4 text-center text-white">
            <div>
              <MapPin className="mx-auto size-12 text-brand" aria-hidden />
              <p className="mt-4 font-display text-2xl tracking-wider uppercase">Google Map placeholder</p>
              <p className="mt-2 text-white/75">{site.addressOneLine}</p>
              <p className="mt-4 text-sm text-white/60">
                Set <code className="rounded bg-white/10 px-1.5 py-0.5">googleMapEmbedUrl</code> in lib/site.ts to show
                the map.
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
