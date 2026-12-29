import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";
import SpeedLines from "./SpeedLines";

const serviceLinks = [
  { href: "/services#dry-van", label: "Dry Van" },
  { href: "/services#expedited", label: "Expedited Freight" },
  { href: "/services#otr", label: "OTR / Long Haul" },
  { href: "/services#regional", label: "Regional" },
  { href: "/services#dedicated", label: "Dedicated Lanes" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal text-white/80">
      <SpeedLines className="pointer-events-none absolute -top-6 right-0 h-40 w-[34rem] text-white/[0.04]" />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${site.name} home`} className="inline-block">
              <Logo variant="white" className="h-14 w-auto" title="" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Dependable truckload capacity for shippers and brokers, and a respectful,
              professional carrier for owner operators to haul with.
            </p>
            <dl className="mt-6 space-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="font-semibold text-white">USDOT #</dt>
                <dd>{site.usdotNumber}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-white">MC #</dt>
                <dd>{site.mcNumber}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-base text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-brand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-base text-white">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-brand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-base text-white">Contact</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 hover:text-brand">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-start gap-3 break-all hover:text-brand">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                <address className="not-italic">{site.addressOneLine}</address>
              </li>
            </ul>
            <Link
              href="/drivers#apply"
              className="mt-6 inline-flex rounded-md bg-brand px-5 py-2.5 font-display text-sm font-semibold tracking-wider text-charcoal uppercase transition-colors hover:bg-brand-dark hover:text-white"
            >
              Become a Driver
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>
            USDOT # {site.usdotNumber} · MC # {site.mcNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
