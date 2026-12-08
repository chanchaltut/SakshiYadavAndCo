# AIO Tax Solutions — Website

Website of **AIO Tax Solutions**, tax, GST and business compliance consultants founded by CA Sakshi Yadav — SF-57, Ansal Fortune, Sector 18, Noida — https://www.aiotaxsolutions.in

React 18 + Vite + Tailwind CSS, deployed on Vercel.

## Commands

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/ (includes pre-rendered pages, sitemap, llms.txt)
npm run preview    # serve the production build
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Business details, contact info, domain, services, FAQs, founder profile | `src/utils/constants.js` |
| Show / hide fees (off by default) | `SITE_FLAGS.showPricing` in `src/utils/constants.js` |
| Insights articles | `src/data/articles.js` |
| Titles, descriptions, canonical URLs, JSON-LD for every page | `src/seo/routes.js` |
| Build-time pre-rendering, sitemap.xml, llms.txt, llms-full.txt | `plugins/seo.js` |
| Logo (header / footer / loader) | `src/components/Logo.jsx` — same artwork as `public/aio-mark.svg` |
| Design tokens (colours, fonts) | `tailwind.config.js`, `src/index.css` |
| Social banner, favicons, logo PNGs | `scripts/brand-assets/*` → `./scripts/build-brand-assets.sh` |

## Changing the domain

The domain lives in one place: `BRAND.website` and `BRAND.domain` in `src/utils/constants.js`. After changing it, also update the `Sitemap:` line in `public/robots.txt` and the domain printed on the share image (`scripts/brand-assets/og.html`), then run `./scripts/build-brand-assets.sh` and `npm run build`.

## SEO / AEO / GEO

- Every route is pre-rendered at build time with its own title, meta, canonical, Open Graph/Twitter tags, JSON-LD and readable body copy, so link previews (WhatsApp, LinkedIn, X) and AI crawlers that don't run JavaScript see real content.
- Structured data: `AccountingService` with address, geo, hours, area served and offer catalogue; `Person` for CA Sakshi Yadav (founder); `Service` + `FAQPage` per service; `Article` per post; `BreadcrumbList` everywhere.
- `sitemap.xml`, `llms.txt` and `llms-full.txt` are generated from the same data on every build. `robots.txt` explicitly allows search and AI answer-engine crawlers.
- New pages: add the route in `src/App.jsx` and its entry in `src/seo/routes.js` — pre-rendering and the sitemap pick it up automatically.

## Brand

- Mark: the navy hexagon bar-chart with rising arrow (`public/aio-mark.svg`), colour `#003C70`.
- Lock-up: mark on the left, "AIO" over a letter-spaced "TAX SOLUTIONS" (Montserrat Bold).
- Palette: navy `#003C70` (primary), ink `#0A1C31` (text), sky `#2D93DD` (accent, sparingly), white / mist `#F8FAFC` surfaces.
- Taglines: "Your Business. Our Support." and "Plan · Register · Grow".

Regenerate the brand images with `./scripts/build-brand-assets.sh` (needs Google Chrome and Python 3 with Pillow).
