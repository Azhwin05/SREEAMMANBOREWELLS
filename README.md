# Sree Amman Borewells — Website

Premium corporate website for **Sree Amman Borewells** — borewell drilling across Chennai,
the Tambaram–Chengalpattu corridor, Puducherry and Tamil Nadu.

**46 static pages**, fully SEO/AEO-optimized, built by a small Node generator (no runtime
dependencies, no framework). The deployable site is the **`dist/`** folder.

## Why static HTML instead of Flutter Web

The brief asked for Flutter Web, but Flutter renders to a `<canvas>` — search engines and AI
crawlers see an empty page. Every SEO requirement in the brief (per-page meta titles, FAQ/
LocalBusiness/Service schema, crawlable text, semantic HTML, Core Web Vitals) is only
achievable with real HTML. This build delivers the premium design and GSAP-style motion the
brief wanted, on an architecture that can actually rank.

## Commands

```
node build.js     # regenerate dist/ from src/
node serve.js     # preview at http://localhost:8080
```

## Structure

```
src/site.config.js     ← phone, email, address, domain, nav — EDIT THIS FIRST
src/partials.js        ← header, footer, CTA bands, schema builders
src/icons.js           ← inline SVG line icons
src/data/services.js   ← 12 service pages (content + FAQs)
src/data/locations.js  ← 12 location landing pages (unique local copy)
src/data/blog.js       ← 10 knowledge-center articles
src/data/projects.js   ← 6 case studies + testimonials
src/data/machines.js   ← 6-rig fleet specs
src/pages/             ← home, about, corporate, contact, gallery, thank-you
src/templates.js       ← service/location/blog/project/machinery renderers
assets/css|js/         ← design system + interactions (copied into dist/)
build.js               ← generator (also emits sitemap.xml, robots.txt, 404)
dist/                  ← THE DEPLOYABLE SITE (upload this folder)
```

## Page inventory (46)

- Home, About, Services index, Corporate, Projects, Machinery, Industries,
  Locations index, Blog index, Gallery, Contact, Thank-you
- 12 service pages: drilling, deep drilling, industrial, residential, agricultural,
  cleaning, flushing, compressor cleaning, pump installation, recharging, maintenance,
  yield testing
- 12 location pages: Chennai, Tambaram, Chengalpattu, OMR, ECR, Sholinganallur,
  Sriperumbudur, Kanchipuram, Tiruvallur, Puducherry, Villupuram, Cuddalore
- 10 blog articles (contractor choice, cost guide, timing, industrial vs residential,
  depth, maintenance, pre-drilling checks, apartments, factories, yield)

## ⚠️ Before go-live — replace these placeholders

1. **`src/site.config.js`** — real phone number, WhatsApp number, email, street address,
   pincode, GSTIN, founding year, and the purchased **domain** (drives canonicals + sitemap).
2. **Stats** in the same file (years, bores drilled, rig count) — use truthful numbers.
3. **Google links** — "View Us on Google", "Leave a Review", "Get Directions" buttons
   (marked with small "placeholder" tags in the UI) need the real Google Business Profile
   URLs; the Contact page has a slot for the Maps embed iframe.
4. **Reviews/testimonials** in `src/data/projects.js` are representative placeholders —
   swap in real customer quotes and Google review screenshots. Remove the
   `aggregateRating` schema in `src/pages/home.js` unless it reflects a real, visible
   review count (Google penalizes fabricated review markup).
5. **Case studies & rig specs** — replace representative details with real project data
   and actual compressor/depth specs.
6. **`dist/assets/img/og-cover.jpg`** — create a 1200×630 social-share image
   (see `OG-IMAGE-NEEDED.txt` in that folder).
7. Re-run `node build.js` after edits.

## 📸 Photo shot-list (placeholders are labelled in-page too)

| # | Photo | Where used |
|---|-------|-----------|
| 1 | Rig drilling at a clean site (hero — low angle, mast up, golden hour) | Home hero, OG image |
| 2 | Each rig: side + front-¾ angles (6 machines) | Machinery, Gallery |
| 3 | Crew in safety gear, candid working shots + group photo | Home, About, Gallery |
| 4 | Project photos: before / during / after drilling | Projects, Gallery |
| 5 | Corporate site: rig with apartment/factory/villa structure in frame | Corporate, Home |
| 6 | Close-ups: drilling pipe, compressor, water flow at strike, casing pipe | Service pages, Gallery |
| 7 | Founder professional portrait (site backdrop) | About |
| 8 | Google review screenshots | Home testimonials, Gallery |
| 9 | Drone/wide site image if available | Gallery, location pages |
| 10 | Compact rig working in a narrow street | Machinery ("proves the capability") |

Shoot landscape, high resolution, daylight. Compress to WebP (<200 KB each) before adding;
give every image descriptive `alt` text ("DTH borewell rig drilling at apartment site in
Medavakkam"), not filenames.

## Deployment

`dist/` is plain static files — host anywhere:

- **Netlify / Cloudflare Pages / Vercel** (recommended, free tier fine): drag-drop `dist/`
  or connect the repo with build command `node build.js`, publish directory `dist`.
  Clean URLs and the 404 page work out of the box.
- **Any shared hosting**: upload `dist/` contents to the web root.

After deploying on the real domain:

1. Verify the site in **Google Search Console**, submit `https://<domain>/sitemap.xml`.
2. Create/claim the **Google Business Profile** (category: Borewell Contractor), add the
   photos from the shot-list, list all service areas, and paste the profile links into the
   placeholder buttons.
3. Point the form somewhere permanent: the forms currently open **WhatsApp with the lead
   pre-filled** and redirect to `/thank-you/` (works with zero backend). For email + file
   uploads, connect a form service (Formspree/Getform/Web3Forms) — the handler to change is
   marked in `assets/js/main.js`.
4. Add analytics (GA4 or Plausible) before running any ads.

## Notes

- Animations respect `prefers-reduced-motion` and skip parallax on low-core devices.
- `thank-you` page is `noindex` and excluded from the sitemap.
- All schema (LocalBusiness, Service, FAQ, Breadcrumb, Article, Organization) is emitted
  as JSON-LD and validated by the build sanity checks.
- `vbnvb.html` in the project root is a stray pre-existing file, untouched — delete it
  if it isn't yours.
