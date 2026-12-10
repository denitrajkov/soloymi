import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SpeedLines from "@/components/SpeedLines";
import { ContactCta, DriverBanner, FactStrip, Testimonials } from "@/components/sections";
import { ButtonLink, Container, Eyebrow, PlaceholderNote, SectionHeading } from "@/components/ui";
import { homeHeroImage, images, services, whyUs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Reliable Trucking & Freight Services",
  description:
    "SOLOYMI INC is a US trucking company offering dry van, expedited, OTR, regional, and dedicated lane freight services. Request a quote or apply to drive with us.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="speed-texture relative overflow-hidden bg-charcoal text-white">
        <Image
          src={homeHeroImage.src}
          alt={homeHeroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-charcoal/55 to-charcoal/85 md:bg-linear-to-r md:from-charcoal md:via-charcoal/80 md:to-charcoal/20"
          aria-hidden
        />
        <SpeedLines className="pointer-events-none absolute -bottom-6 -left-24 h-64 w-[52rem] text-brand/10" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-brand" aria-hidden />
        <Container className="relative py-16 sm:py-20 lg:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow light>Truckload carrier · {site.coverageArea}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                Reliable Freight.
                <br />
                <span className="text-brand">On Time.</span> Every Time.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
                {site.name} moves dry van and time-critical freight with professional CDL-A drivers,
                proactive communication, and a safety-first culture, so shippers and brokers can
                count on every load.
              </p>
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/drivers#apply">
                Become a Driver <ArrowRight className="size-5" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-light">
                Our Services
              </ButtonLink>
            </Reveal>
            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
                <li>USDOT # {site.usdotNumber}</li>
                <li>MC # {site.mcNumber}</li>
                <li>
                  <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-brand">
                    <Phone className="size-4 text-brand" aria-hidden /> {site.phone}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Services overview */}
      <section className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Freight solutions built around your schedule"
              intro="From a single expedited load to recurring dedicated lanes, we match the right truck and driver to your freight."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 font-display font-semibold tracking-wider text-brand-ink uppercase hover:text-charcoal"
            >
              All services <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 80}>
                <Link
                  href={`/services#${s.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-black/10 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand hover:shadow-xl"
                >
                  <span className="grid size-12 place-items-center rounded-md bg-charcoal text-brand transition-colors group-hover:bg-brand group-hover:text-charcoal">
                    <s.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl">{s.name}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-graphite">{s.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform group-hover:scale-x-100" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="relative overflow-hidden bg-mist py-20 lg:py-28">
        <SpeedLines className="pointer-events-none absolute top-10 -right-32 h-48 w-[40rem] text-charcoal/[0.04]" />
        <Container className="relative">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A carrier you don't have to chase"
            intro="Shippers and brokers work with us because we do what we say, and we tell you when something changes."
          />
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 3) * 100} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-md bg-brand text-charcoal">
                  <item.icon className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-graphite">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-14">
            <FactStrip />
          </Reveal>
        </Container>
      </section>

      {/* Coverage area */}
      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Coverage Area"
              title="Where we run"
              intro={
                <>
                  We haul freight throughout <strong className="text-charcoal">{site.coverageArea}</strong>. Have a lane
                  that isn&apos;t listed? Ask us. If we can&apos;t cover it well, we&apos;ll tell you up front.
                </>
              }
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["[PRIMARY REGION / LANE 1]", "[PRIMARY REGION / LANE 2]", "[PRIMARY REGION / LANE 3]", "[PRIMARY REGION / LANE 4]"].map(
                (lane) => (
                  <li key={lane} className="flex items-center gap-3 rounded-md bg-mist px-4 py-3 font-medium">
                    <MapPin className="size-5 shrink-0 text-brand-dark" aria-hidden />
                    {lane}
                  </li>
                ),
              )}
            </ul>
            <ul className="mt-8 space-y-2 text-graphite">
              {["Full truckload dry van", "Expedited and time-critical", "One-time loads or recurring lanes"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="size-5 text-brand-dark" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <PlaceholderNote>Replace lanes and map with your real service area</PlaceholderNote>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Image
              src={images.coverage.src}
              alt={images.coverage.alt}
              width={images.coverage.width}
              height={images.coverage.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full rounded-lg shadow-xl"
            />
          </Reveal>
        </Container>
      </section>

      <DriverBanner />
      <Testimonials />
      <ContactCta />
    </>
  );
}
