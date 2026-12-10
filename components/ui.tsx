import Image from "next/image";
import Link from "next/link";
import SpeedLines from "./SpeedLines";

type ButtonVariant = "primary" | "outline" | "outline-light" | "dark";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "bg-brand text-charcoal hover:bg-brand-dark hover:text-white shadow-sm",
  outline: "border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white",
  "outline-light": "border-2 border-white/80 text-white hover:bg-white hover:text-charcoal",
  dark: "bg-charcoal text-white hover:bg-black",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 font-display text-base font-semibold tracking-wider uppercase transition-colors ${buttonStyles[variant]} ${extra}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/** Small uppercase label with the green speed-line dash. */
export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 font-display text-sm font-semibold tracking-[0.2em] uppercase ${
        light ? "text-brand" : "text-brand-ink"
      }`}
    >
      <span className="flex flex-col gap-[3px]" aria-hidden>
        <span className="block h-[3px] w-7 -skew-x-12 bg-brand" />
        <span className="block h-[3px] w-4 -skew-x-12 bg-brand/70" />
      </span>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  center = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center [&>p:first-child]:justify-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${light ? "text-white" : "text-charcoal"}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/75" : "text-graphite"}`}>{intro}</p>}
    </div>
  );
}

/** Dark page header used on inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  image,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
  /** Optional background photo, darkened so the text stays readable. */
  image?: { src: string; alt: string };
}) {
  return (
    <section className="speed-texture relative overflow-hidden bg-charcoal text-white">
      {image && (
        <>
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
          <div
            className="absolute inset-0 bg-linear-to-b from-charcoal/55 to-charcoal/85 md:bg-linear-to-r md:from-charcoal md:via-charcoal/85 md:to-charcoal/40"
            aria-hidden
          />
        </>
      )}
      <SpeedLines className="pointer-events-none absolute top-1/2 -right-24 h-56 w-[44rem] -translate-y-1/2 text-brand/15 max-md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-brand" aria-hidden />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

/** Visually flags content that must be replaced before launch. */
export function PlaceholderNote({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-dashed border-amber-500 bg-amber-50 px-2 py-0.5 text-xs font-semibold tracking-wide text-amber-900 uppercase">
      {children}
    </span>
  );
}
