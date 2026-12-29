import {
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  MonitorSmartphone,
  ShieldCheck,
  TestTube2,
  Wrench,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactCta, DriverBanner, FramedImage } from "@/components/sections";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { images, pageHeroImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Safety & Compliance",
  description:
    "Safety comes first at SOLOYMI INC: FMCSA compliance, Hours-of-Service and ELD rules, drug and alcohol testing, driver training, and preventive maintenance.",
  path: "/safety",
});

const compliance = [
  {
    icon: FileCheck2,
    title: "FMCSA Compliance",
    text: "We operate under USDOT and MC authority and follow Federal Motor Carrier Safety Regulations, including driver qualification files and annual reviews.",
  },
  {
    icon: MonitorSmartphone,
    title: "Hours of Service & ELDs",
    text: "Trips are planned within Hours-of-Service limits and logged on electronic logging devices. We never ask a driver to run over hours.",
  },
  {
    icon: TestTube2,
    title: "Drug & Alcohol Program",
    text: "Pre-employment, random, post-accident, and reasonable-suspicion testing in line with DOT requirements, including Clearinghouse queries.",
  },
  {
    icon: GraduationCap,
    title: "Driver Training",
    text: "Orientation and ongoing safety reminders cover defensive driving, cargo securement, weather, and company policy. [Describe your training program.]",
  },
];

const maintenance = [
  "Pre-trip and post-trip inspections on every trip, with written vehicle inspection reports (DVIRs)",
  "Preventive maintenance every [PM INTERVAL, e.g. 15,000 miles]",
  "Annual DOT inspections on every truck and trailer",
  "Defects reported by drivers are repaired before the unit is dispatched",
  "Tire, brake, and lighting checks as part of every inspection",
];

export default function SafetyPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.safety}
        eyebrow="Safety"
        title="Safety isn't a slogan. It's how we operate."
        intro="Every load we haul shares the road with families, coworkers, and neighbors. That's why safety comes before speed, before convenience, and before any deadline."
      />

      {/* Commitment */}
      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Our Commitment" title="Safe drivers, safe equipment, safe decisions" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-graphite">
              <p>
                Safety starts with who we hire. We carefully qualify every driver, review their record, and make sure
                they understand that the safe choice is always the right choice, even when it means a delay.
              </p>
              <p>
                It continues with how we work every day: realistic schedules, well-maintained equipment, honest
                communication about weather and road conditions, and dispatchers who support a driver&apos;s call to
                stop.
              </p>
            </div>
            <a
              href={`https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=${site.usdotNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-ink underline underline-offset-4 hover:text-charcoal"
            >
              Look up USDOT # {site.usdotNumber} on FMCSA SAFER <ExternalLink className="size-4" aria-hidden />
            </a>
          </Reveal>
          <Reveal delay={120}>
            <FramedImage image={images.safety} />
          </Reveal>
        </Container>
      </section>

      {/* Compliance */}
      <section className="bg-mist py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Compliance"
            title="Following the rules, every mile"
            intro="Federal regulations set the minimum. We treat them as the foundation of our safety program."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {compliance.map((c, i) => (
              <Reveal
                as="li"
                key={c.title}
                delay={(i % 2) * 100}
                className="flex gap-5 rounded-lg bg-white p-7 shadow-sm"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-charcoal text-brand">
                  <c.icon className="size-7" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-graphite">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Maintenance */}
      <section className="speed-texture bg-charcoal py-20 text-white lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="grid size-16 place-items-center rounded-lg bg-brand text-charcoal">
              <Wrench className="size-8" aria-hidden />
            </span>
            <div className="mt-6" />
            <SectionHeading
              light
              eyebrow="Maintenance"
              title="Equipment you can count on"
              intro="A well-maintained truck is a safer truck, and a more reliable one. Our maintenance program is built to catch problems before they reach the road."
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <ul className="divide-y divide-white/10 rounded-lg border border-white/10">
              {maintenance.map((m) => (
                <li key={m} className="flex gap-4 p-5 text-lg">
                  <ClipboardCheck className="mt-0.5 size-6 shrink-0 text-brand" aria-hidden />
                  <span className="text-white/90">{m}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
              <ShieldCheck className="size-4 text-brand" aria-hidden />
              Fully insured carrier. Certificates of insurance available on request.
            </p>
          </Reveal>
        </Container>
      </section>

      <DriverBanner />
      <ContactCta title="Partner with a safety-first carrier" />
    </>
  );
}
