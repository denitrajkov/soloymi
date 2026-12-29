import {
  ArrowDown,
  BadgeCheck,
  CalendarClock,
  CircleDollarSign,
  HeartPulse,
  Home,
  Mail,
  Phone,
  Truck,
  Users,
} from "lucide-react";
import DriverApplicationForm from "@/components/forms/DriverApplicationForm";
import Reveal from "@/components/Reveal";
import { FramedImage, Testimonials } from "@/components/sections";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { images, pageHeroImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Owner Operator Trucking Jobs",
  description:
    "Now hiring owner operators. See what SOLOYMI INC offers owner operators, the requirements, and apply online in a few minutes.",
  path: "/drivers",
});

const benefits = [
  {
    icon: CircleDollarSign,
    title: "Clear Rates & Settlements",
    text: "Before you haul, recruiting walks you through the lane rate, how pay is calculated, which deductions apply, and when settlements go out. No surprises.",
  },
  {
    icon: Home,
    title: "Home Time",
    text: "Local, regional, and OTR runs depending on freight in your area. Tell us how often you want to be home and we plan around it.",
  },
  {
    icon: Truck,
    title: "Your Truck, Steady Freight",
    text: "Bring your truck and we keep it loaded with 53' dry van freight from shippers and brokers we work with every week.",
  },
  {
    icon: CalendarClock,
    title: "Consistent Miles",
    text: "Loads are planned ahead so you spend your time moving, not sitting and waiting for the next dispatch.",
  },
  {
    icon: HeartPulse,
    title: "Safety Comes First",
    text: "We never push you to run tired or cut corners. Hours-of-Service compliance and your safety come before any delivery time.",
  },
  {
    icon: Users,
    title: "Respect & Support",
    text: "Dispatchers who pick up the phone, listen, and treat you like a professional, because you are.",
  },
];

const requirements = [
  "Your own truck, in safe working order",
  "Valid Class A Commercial Driver's License (CDL-A)",
  "At least 2 years of verifiable CDL-A driving experience",
  "At least 21 years old (required for interstate driving)",
  "Safe driving record with no major violations",
  "Current DOT medical card",
  "Able to pass a DOT pre-employment drug screen",
];

export default function DriversPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.drivers}
        eyebrow="Owner Operators · Now Hiring"
        title="Drive with SOLOYMI INC"
        intro="We're looking for safe, professional owner operators who take pride in their work. In return, you get steady freight, straight answers about rates and settlements, and a dispatch team that has your back."
      >
        <ButtonLink href="#apply">
          Apply Now <ArrowDown className="size-5" aria-hidden />
        </ButtonLink>
        <ButtonLink href={site.phoneHref} variant="outline-light">
          <Phone className="size-5" aria-hidden /> Call Recruiting
        </ButtonLink>
      </PageHero>

      {/* Benefits */}
      <section className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Driver Benefits"
              title="What you can expect"
              intro="Clear expectations from day one, and we keep our word."
            />
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal
                as="li"
                key={b.title}
                delay={(i % 3) * 90}
                className="group rounded-lg border border-black/10 p-7 transition-colors hover:border-brand"
              >
                <span className="grid size-12 place-items-center rounded-md bg-charcoal text-brand transition-colors group-hover:bg-brand group-hover:text-charcoal">
                  <b.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{b.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Requirements */}
      <section className="bg-mist py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <FramedImage image={images.drivers} />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Requirements" title="Who we're looking for" />
            <ul className="mt-8 space-y-4">
              {requirements.map((r) => (
                <li key={r} className="flex gap-3 text-lg">
                  <BadgeCheck className="mt-1 size-6 shrink-0 text-brand-dark" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-graphite">
              All owner operators are subject to a background check, MVR review, and DOT-required screening. Ask recruiting about equipment requirements.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Application form */}
      <section id="apply" className="py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Apply Now"
              title="Start your application"
              intro="Takes about two minutes. If it looks like a match, recruiting will call you to talk through routes, equipment, and onboarding."
            />
            <div className="mt-8 space-y-4 rounded-lg bg-charcoal p-7 text-white">
              <p className="font-display text-lg font-semibold tracking-wider uppercase">Prefer to talk?</p>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-brand">
                <Phone className="size-5 text-brand" aria-hidden /> {site.phone}
              </a>
              <a href={site.emailHref} className="flex items-center gap-3 break-all hover:text-brand">
                <Mail className="size-5 shrink-0 text-brand" aria-hidden /> {site.driverEmail}
              </a>
            </div>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-6 shadow-lg sm:p-10 lg:col-span-8">
            <DriverApplicationForm />
          </div>
        </Container>
      </section>

      <Testimonials />

      <section className="py-10">
        <Container>
          <p className="text-center text-sm text-graphite">
            {site.name} is an equal opportunity employer. [Confirm or edit this statement with your HR/legal advisor.]
          </p>
        </Container>
      </section>
    </>
  );
}
