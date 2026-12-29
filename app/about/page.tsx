import { ArrowRight, Handshake, MessageSquare, ShieldCheck, Target, Timer } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactCta, DriverBanner, FactStrip, FramedImage } from "@/components/sections";
import { ButtonLink, Container, PageHero, SectionHeading } from "@/components/ui";
import { images, pageHeroImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about SOLOYMI INC, a US trucking company built on safety, reliability, and clear communication with shippers, brokers, and drivers.",
  path: "/about",
});

const values = [
  {
    icon: ShieldCheck,
    title: "Safety",
    text: "Nothing on the schedule is worth an unsafe decision. We hire carefully, maintain our equipment, follow the regulations, and support drivers who make the safe call.",
  },
  {
    icon: Timer,
    title: "Reliability",
    text: "We commit to what we can deliver and then deliver it. Realistic appointments, careful planning, and follow-through on every load.",
  },
  {
    icon: MessageSquare,
    title: "Communication",
    text: "Proactive updates, honest answers, and a real person on the phone. Our customers and drivers should never have to wonder what's happening.",
  },
  {
    icon: Handshake,
    title: "Respect",
    text: "We treat our drivers, our customers, and everyone at the dock the way we want to be treated. Long-term relationships are built that way.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={pageHeroImages.about}
        eyebrow="About Us"
        title={<>Built on hard work and a promise kept</>}
        intro={`${site.name} is a trucking company serving shippers and brokers across the Midwest and nationwide. We keep it simple: move freight safely, deliver on time, and communicate every step of the way.`}
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Our Story" title="From the first load to today" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-graphite">
              <p>
                {site.name} was started by people who spent years around trucks, docks, and dispatch boards, and who
                saw the same problems over and over: loads that went quiet after pickup, missed appointments nobody
                warned about, and drivers treated like numbers. We set out to run a carrier that does the opposite.
              </p>
              <p>
                Today we run 53&apos; dry vans for shippers and freight brokers across the Midwest and on long-haul
                lanes nationwide, from one-time spot loads to recurring dedicated freight. Every load gets a plan,
                a dispatcher who knows where it is, and a driver who takes pride in delivering it right.
              </p>
              <p>
                What hasn&apos;t changed is how we work: we answer the phone, we tell the truth about what&apos;s
                possible, and we treat every load like it matters, because to our customers, it does.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <FramedImage image={images.about} />
          </Reveal>
        </Container>
      </section>

      {/* Mission */}
      <section className="speed-texture relative overflow-hidden bg-charcoal py-20 text-white lg:py-24">
        <Container className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <span className="grid size-16 place-items-center rounded-lg bg-brand text-charcoal">
              <Target className="size-8" aria-hidden />
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl">Our Mission</h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-8">
            <p className="font-display text-2xl leading-snug font-medium tracking-wide sm:text-3xl">
              To be the carrier shippers and brokers call first, and the company owner operators are proud to haul for, by
              delivering every load safely, on time, and with honest communication.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-mist py-20 lg:py-28">
        <Container>
          <SectionHeading
            center
            eyebrow="Our Values"
            title="What we stand for"
            intro="These are the standards we hold ourselves to on every load, every day."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 90}
                className="relative overflow-hidden rounded-lg bg-white p-7 shadow-sm"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-brand" aria-hidden />
                <v.icon className="size-9 text-brand-dark" aria-hidden />
                <h3 className="mt-4 text-2xl">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="At a Glance" title="Company facts" />
            <div className="mt-8">
              <FactStrip />
            </div>
            <div className="mt-8">
              <ButtonLink href="/services" variant="outline">
                See our services <ArrowRight className="size-5" aria-hidden />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <DriverBanner />
      <ContactCta />
    </>
  );
}
