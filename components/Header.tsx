"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu after navigating
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
          scrolled
            ? "border-black/5 shadow-md shadow-black/5"
            : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Logo className="h-11 w-auto lg:h-13" title="" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative rounded px-3 py-2 font-display text-[15px] font-medium tracking-wider uppercase transition-colors hover:text-brand-ink ${
                      isActive(item.href)
                        ? "text-charcoal after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:bg-brand"
                        : "text-graphite"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 font-display text-lg font-semibold tracking-wide text-charcoal hover:text-brand-ink xl:flex"
            >
              <Phone className="size-4 text-brand-dark" aria-hidden />
              {site.phone}
            </a>
            <Link
              href="/drivers#apply"
              className="hidden rounded-md bg-brand px-5 py-2.5 font-display text-[15px] font-semibold tracking-wider text-charcoal uppercase shadow-sm transition-colors hover:bg-brand-dark hover:text-white sm:inline-flex"
            >
              Become a Driver
            </Link>
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.name}`}
              className="grid size-11 place-items-center rounded-md text-charcoal hover:bg-mist lg:hidden"
            >
              <Phone className="size-5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-md text-charcoal hover:bg-mist lg:hidden"
            >
              {open ? (
                <X className="size-6" aria-hidden />
              ) : (
                <Menu className="size-6" aria-hidden />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu. Kept outside <header>: its backdrop-blur would make the header the
          containing block for this fixed panel, collapsing it to zero height. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t border-black/5 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="px-4 py-6 sm:px-6">
          <ul className="divide-y divide-black/5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-display text-xl font-medium tracking-wider uppercase ${
                    isActive(item.href) ? "text-brand-ink" : "text-charcoal"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="h-0.5 w-6 bg-brand" aria-hidden />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link
              href="/drivers#apply"
              className="rounded-md bg-brand px-5 py-3.5 text-center font-display text-lg font-semibold tracking-wider text-charcoal uppercase"
            >
              Become a Driver
            </Link>
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 rounded-md border-2 border-charcoal px-5 py-3 font-display text-lg font-semibold tracking-wider uppercase"
            >
              <Phone className="size-5" aria-hidden /> Call {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
