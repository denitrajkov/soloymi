import { ImageResponse } from "next/og";
import {
  BRAND,
  CAB_PATH,
  CAB_STROKE_FULL,
  FULL_LINES,
  FULL_VIEWBOX,
  WINDOW_PATH,
  WORDMARK_INC,
  WORDMARK_SOLOYMI,
} from "@/components/logo-geometry";

export const alt = "SOLOYMI INC: Reliable Freight. On Time. Every Time.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// White-lines + green-accent version of the logo for the dark background
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FULL_VIEWBOX}">${FULL_LINES.map(
  (d) => `<path fill="${BRAND.white}" d="${d}"/>`,
).join("")}<path fill="${BRAND.white}" d="${WINDOW_PATH}"/><path d="${CAB_PATH}" fill="none" stroke="${BRAND.green}" stroke-width="${CAB_STROKE_FULL}" stroke-linecap="round" stroke-linejoin="round"/><path fill="${BRAND.green}" d="${WORDMARK_SOLOYMI}"/><path fill="${BRAND.white}" d="${WORDMARK_INC}"/></svg>`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND.charcoal,
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`}
          width={729}
          height={300}
          alt=""
        />
        <div
          style={{
            marginTop: 36,
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: 2,
            color: BRAND.white,
            textTransform: "uppercase",
          }}
        >
          Reliable Freight. On Time. Every Time.
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 16, background: BRAND.green }} />
      </div>
    ),
    size,
  );
}
