# Runax Institute

Modern Astro website for **Runax Institute** (`https://www.runaxinstitute.com/`), built following the exact repository structure and preserving every live page URL, section, content block, and brand color palette (`#2d2b75` Royal Navy, `#1e1666` Deep Indigo, `#ed1c24` Crimson Red).

## Structure

- `src/pages/` — Exact live URL routes (`/`, `/about-us/`, `/admissions/apply-online/`, `/courses/`, `/hotel-management-course-kolkata/`, `/hospitality-management-course-kolkata/`, `/hospital-management-course-kolkata/`, `/culinary-management-course-kolkata/`, `/aviation-management-course-kolkata/`, `/bba-course-in-kolkata/`, `/bca-course-in-kolkata/`, `/gallery/`, `/contact-us/`, `/blog/`, `/payment/`, `/privacy-policy/`, `/[article]/`, `/sitemap.xml`).
- `src/components/` — Navigation, homepage sections, course templates, forms, SEO, and shared UI primitives.
- `src/data/` — Structured site data, navigation, footer, courses, gallery, privacy policy, SEO metadata, and 20 full blog posts.
- `src/assets/` — Local optimized Runax images, logos, favicons, and self-hosted Poppins & Lato WOFF2 fonts.
- `src/styles/` — Tailwind v4 theme, Runax brand tokens, font faces, and motion styles.
- `integrations/` — Static asset publishing for brand media, favicons, and fonts.

## Commands

Requires Node.js `>=22.23.4` (for Astro 7.5):

```bash
npm install
npm run dev
npm run build
npm run preview
```
