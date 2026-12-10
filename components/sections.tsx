import { ArrowRight, Phone, Quote } from "lucide-react";
import Image from "next/image";
import { images } from "@/lib/content";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import SpeedLines from "./SpeedLines";
import { ButtonLink, Container, PlaceholderNote, SectionHeading } from "./ui";

/** Driver recruiting banner (home, about, safety). */
export function DriverBanner() {
  return (
    <section className="relative overflow-hidden bg-brand">
      <SpeedLines className="pointer-events-none absolute inset-y-0 -left-10 h-full w-[40rem] text-white/20 max-md:hidden" flip />
      <Container className="relative flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center lg:py-16">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-charcoal uppercase">Now hiring CDL-A drivers</p>
          <h2 className="mt-2 text-3xl leading-tight text-charcoal sm:text-4xl">
            Drive for a company that respects your time and your miles.
          </h2>
          <p className="mt-3 text-lg text-charcoal/85">
            Straight answers about pay and home time, equipment that&apos;s taken care of, and dispatchers who have your back.
          </p>
        </Reveal>
        <Reveal delay={120} className="flex flex-wrap gap-3">
          <ButtonLink href="/drivers#apply" variant="dark">
            Apply Now <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/drivers" variant="outline">
            Driver Benefits
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

/** Closing contact call-to-action. */
export function ContactCta({
  title = "Have freight that needs to move?",
  text = "Tell us about your load and we'll get back to you with a quote. Prefer to talk? Call dispatch directly.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="speed-texture relative overflow-hidden bg-charcoal text-white">
      <SpeedLines className="pointer-events-none absolute -right-20 bottom-0 h-48 w-[40rem] text-brand/15" />
      <Container className="relative py-16 text-center lg:py-20">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact#quote">
              Get a Quote <ArrowRight className="size-5" aria-hidden />
            </ButtonLink>
            <ButtonLink href={site.phoneHref} variant="outline-light">
              <Phone className="size-5" aria-hidden /> {site.phone}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/**
 * Testimonials. PLACEHOLDER CONTENT: replace each quote with a real, approved customer
 * or driver testimonial (with permission) before launch, or remove the section.
 */
const testimonials = [
  { quote: "[Placeholder: replace with a real testimonial from a shipper or broker.]", name: "[Customer Name]", role: "[Title, Company]" },
  { quote: "[Placeholder: replace with a real testimonial from a shipper or broker.]", name: "[Customer Name]", role: "[Title, Company]" },
  { quote: "[Placeholder: replace with a real testimonial from one of your drivers.]", name: "[Driver Name]", role: "CDL-A Driver" },
];

export function Testimonials() {
  return (
    <section className="bg-mist py-20 lg:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="Testimonials" title="What our partners say" />
          <PlaceholderNote>Placeholder content, replace before launch</PlaceholderNote>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 100} className="flex flex-col rounded-lg border border-dashed border-graphite/30 bg-white p-7">
              <Quote className="size-8 text-brand" aria-hidden />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-graphite italic">{t.quote}</blockquote>
              <p className="mt-6 font-display text-lg font-semibold tracking-wide uppercase">{t.name}</p>
              <p className="text-sm text-graphite">{t.role}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Image with a green offset frame, used across pages. */
export function FramedImage({
  image,
  className = "",
  priority = false,
}: {
  image: (typeof images)[keyof typeof images];
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-brand sm:translate-x-4 sm:translate-y-4" aria-hidden />
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="relative h-auto w-full rounded-lg object-cover shadow-xl"
      />
    </div>
  );
}

/** Company facts with placeholders: never invent these numbers. */
export function FactStrip() {
  const facts = [
    { value: site.yearFounded, label: "Year founded" },
    { value: site.fleetSize, label: "Trucks in our fleet" },
    { value: site.coverageArea, label: "Service area" },
    { value: site.usdotNumber, label: "USDOT number" },
  ];
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-black/10 lg:grid-cols-4">
      {facts.map((f) => (
        <div key={f.label} className="bg-white p-6">
          <dt className="text-sm text-graphite">{f.label}</dt>
          <dd className="mt-1 font-display text-2xl font-semibold tracking-wide break-words text-charcoal">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

