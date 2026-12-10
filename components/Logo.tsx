import {
  BRAND,
  CAB_PATH,
  CAB_STROKE_FULL,
  CAB_STROKE_ICON,
  FULL_LINES,
  FULL_VIEWBOX,
  ICON_LINES,
  ICON_VIEWBOX,
  WINDOW_PATH,
  WORDMARK_INC,
  WORDMARK_SOLOYMI,
} from "./logo-geometry";

/**
 * SOLOYMI INC logo, redrawn as clean, scalable SVG from the original artwork.
 *
 * Variants:
 *  - "color": full color, for light backgrounds
 *  - "white": all white, for dark backgrounds (footer, dark sections, photos)
 *  - "icon":  truck cab only, for favicon / app icons and tight spaces
 *
 * Geometry lives in ./logo-geometry.ts and is shared with scripts/generate-icons.mjs.
 */
export type LogoVariant = "color" | "white" | "icon";

type LogoProps = {
  variant?: LogoVariant;
  className?: string;
  /** Accessible name. Pass "" when the logo is decorative (e.g. next to visible text). */
  title?: string;
};

export default function Logo({ variant = "color", className, title = "SOLOYMI INC" }: LogoProps) {
  const decorative = title === "";
  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": title } as const);

  const isIcon = variant === "icon";
  const isWhite = variant === "white";
  const lineColor = isWhite ? BRAND.white : BRAND.gray;
  const accent = isWhite ? BRAND.white : BRAND.green;

  return (
    <svg
      viewBox={isIcon ? ICON_VIEWBOX : FULL_VIEWBOX}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...a11y}
    >
      {!decorative && <title>{title}</title>}
      <g fill={lineColor}>
        {(isIcon ? ICON_LINES : FULL_LINES).map((d) => (
          <path key={d} d={d} />
        ))}
        <path d={WINDOW_PATH} />
      </g>
      <path
        d={CAB_PATH}
        fill="none"
        stroke={accent}
        strokeWidth={isIcon ? CAB_STROKE_ICON : CAB_STROKE_FULL}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {!isIcon && (
        <>
          <path d={WORDMARK_SOLOYMI} fill={accent} />
          <path d={WORDMARK_INC} fill={isWhite ? BRAND.white : BRAND.charcoal} />
        </>
      )}
    </svg>
  );
}
