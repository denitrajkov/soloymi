// Generates favicon / app icons and static brand files from the logo geometry.
// Run with: npm run icons   (re-run after changing components/logo-geometry.ts)
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import * as G from "../components/logo-geometry.ts";

const root = new URL("../", import.meta.url);
const out = (p) => new URL(p, root);

const paths = (list, fill) => list.map((d) => `<path fill="${fill}" d="${d}"/>`).join("");
const cab = (stroke, width) =>
  `<path d="${G.CAB_PATH}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

function fullLogo({ white = false } = {}) {
  const lines = white ? G.BRAND.white : G.BRAND.gray;
  const accent = white ? G.BRAND.white : G.BRAND.green;
  const inc = white ? G.BRAND.white : G.BRAND.charcoal;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${G.FULL_VIEWBOX}">${paths(G.FULL_LINES, lines)}<path fill="${lines}" d="${G.WINDOW_PATH}"/>${cab(accent, G.CAB_STROKE_FULL)}<path fill="${accent}" d="${G.WORDMARK_SOLOYMI}"/><path fill="${inc}" d="${G.WORDMARK_INC}"/></svg>`;
}

function iconOnly() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${G.ICON_VIEWBOX}">${paths(G.ICON_LINES, G.BRAND.gray)}<path fill="${G.BRAND.gray}" d="${G.WINDOW_PATH}"/>${cab(G.BRAND.green, G.CAB_STROKE_ICON)}</svg>`;
}

/** App icon: white speed lines + green cab on a charcoal tile. */
function appIcon({ radius = 96, size = 512 } = {}) {
  const [x, y, w] = G.ICON_VIEWBOX.split(" ").map(Number);
  const pad = w * 0.12;
  const vb = `${x - pad} ${y - pad} ${w + pad * 2} ${w + pad * 2}`;
  const r = (radius / size) * (w + pad * 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${size}" height="${size}"><rect x="${x - pad}" y="${y - pad}" width="${w + pad * 2}" height="${w + pad * 2}" rx="${r}" fill="${G.BRAND.charcoal}"/>${paths(G.ICON_LINES, G.BRAND.white)}<path fill="${G.BRAND.white}" d="${G.WINDOW_PATH}"/>${cab(G.BRAND.green, G.CAB_STROKE_ICON + 2)}</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

/** Packs PNG images into a .ico container (supported by all modern browsers). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(data.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([header, dir, ...images.map((i) => i.data)]);
}

await mkdir(out("public/images/brand/"), { recursive: true });

const tile = appIcon();
const square = appIcon({ radius: 0 }); // iOS / Android apply their own mask

await writeFile(out("app/icon.svg"), tile);
await writeFile(
  out("app/favicon.ico"),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tile, size) })))),
);
await writeFile(out("app/apple-icon.png"), await png(square, 180));
await writeFile(out("public/images/brand/icon-192.png"), await png(square, 192));
await writeFile(out("public/images/brand/icon-512.png"), await png(square, 512));

await writeFile(out("public/images/brand/logo-color.svg"), fullLogo());
await writeFile(out("public/images/brand/logo-white.svg"), fullLogo({ white: true }));
await writeFile(out("public/images/brand/logo-icon.svg"), iconOnly());
await writeFile(
  out("public/images/brand/logo-color.png"),
  await sharp(Buffer.from(fullLogo())).resize({ width: 1200 }).png().toBuffer(),
);

console.log("Icons and brand files generated.");
