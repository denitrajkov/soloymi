# SOLOYMI INC website

Next.js (App Router) + TypeScript + Tailwind CSS v4. Ready to deploy on Vercel.

## Run locally
    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # production check

## Where things live
- `lib/site.ts`: company info and placeholders (phone, email, address, MC/USDOT, map URL)
- `lib/content.ts`: services, "why us" points, image paths
- `components/Logo.tsx`: logo (variants: color, white, icon). Geometry is in `components/logo-geometry.ts`
- `npm run icons`: regenerates the favicon, app icons and `/public/images/brand/*` from the logo geometry
- `public/images/`: placeholder images; replace them and update `lib/content.ts`
- `app/api/contact/route.ts`: form endpoint; TODO: connect email sending
- Brand colors: `app/globals.css` (`@theme`): brand, brand-dark, brand-ink, charcoal, graphite, mist

Search the project for `[` placeholders and `TODO` before launch.
