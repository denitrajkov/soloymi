import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactCta } from "@/components/sections";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { services, pageHeroImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trucking Services: Dry Van, Expedited, OTR, Regional & Dedicated",
  description:
    "Dry van, expedited freight, OTR long haul, regional, and dedicated lane trucking services from SOLOYMI INC. Request a fast freight quote.",
  path: "/services",
});

const steps = [
  {
    title: "Request a quote",
    text: "Send us your lane, freight details, and dates. We'll reply with pricing and availability.",
  },
  {
    title: "Confirm & dispatch",
    text: "Once you book, we assign a driver and truck and confirm your pickup appointment.",
  },
  {
    title: "Track & update",
    text: "We keep you posted at pickup, in transit, and if anything changes along the way.",
  },
  {
    title: "Deliver & close",
    text: "Freight delivered, signed POD sent promptly, and paperwork kept simple.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.services}
        eyebrow="Services"
        title="Truckload services that keep your freight moving"
        intro="Whether it's one urgent load or a lane you run every week, we provide dependable capacity, professional drivers, and the communication you need to plan with confidence."
      >
        <ButtonLink href="/contact#quote">
          Get a Quote <ArrowRight className="size-5" aria-hidden />
        </ButtonLink>
      </PageHero>

      {/* Quick nav */}
      <nav
        aria-label="Services"
        className="sticky top-18 z-30 border-b border-black/5 bg-white/95 backdrop-blur lg:top-20"
      >
        <Container>
          <ul className="flex gap-1 overflow-x-auto py-3 text-sm">
            {services.map((s) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="flex items-center gap-2 rounded-full px-4 py-2 font-medium text-graphite hover:bg-mist hover:text-charcoal"
                >
                  <s.icon className="size-4 text-brand-dark" aria-hidden />
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <div className="py-12 lg:py-16">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="py-10 lg:py-14">
            <Container>
              <Reveal
                className={`grid items-start gap-10 rounded-xl border border-black/5 p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14 ${
                  i % 2 ? "bg-mist" : "bg-white shadow-sm"
                }`}
              >
                <div className="lg:col-span-5">
                  <span className="grid size-16 place-items-center rounded-lg bg-charcoal text-brand">
                    <s.icon className="size-8" aria-hidden />
                  </span>
                  <p className="mt-6 font-display text-sm font-semibold tracking-[0.2em] text-brand-ink uppercase">
                    Service 0{i + 1}
                  </p>
                  <h2 id={`${s.id}-title`} className="mt-1 text-3xl sm:text-4xl">
                    {s.name}
                  </h2>
                  <p className="mt-3 text-lg font-medium text-charcoal">{s.summary}</p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-lg leading-relaxed text-graphite">{s.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-dark" aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href="/contact#quote" variant="outline" className="mt-8">
                    Quote a {s.name.split(" /")[0]} load <ArrowRight className="size-5" aria-hidden />
                  </ButtonLink>
                </div>
              </Reveal>
            </Container>
          </section>
        ))}
      </div>

      {/* How it works */}
      <section className="bg-mist py-20 lg:py-24">
        <Container>
          <SectionHeading center eyebrow="How It Works" title="Booking a load is simple" />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100} className="relative rounded-lg bg-white p-7 shadow-sm">
                <span className="font-display text-5xl font-bold text-brand-dark" aria-hidden>
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <ContactCta title="Ready to book your next load?" />
    </>
  );
}
