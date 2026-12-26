## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Indian IHM rebuild brief

Updated: 13 December 2026. The first Astro homepage build passes. The shared layout, navigation, footer, SEO metadata and ten homepage sections are implemented. The homepage uses local content, Astro markup and Tailwind. The hero uses a local poster and optionally src/assets/home/videos/campus.mp4 when present at build time. Do not load external media on the homepage. Playback and navigation were checked in desktop and mobile previews. Full accessibility and performance audits remain pending. Other pages still link to the existing site. The full migration inventory and first course page remain pending.

### Objective and scope

Rebuild https://indianihm.com/ in this Astro repository. Preserve the Indian IHM brand, indigo-and-gold theme, navigation labels, menu hierarchy, and useful existing URLs. Modernize the visual design, mobile experience, page opening, and interactions. Make the site fast, accessible, crawlable, and easy to maintain.

The user explicitly requested research and a plan first, saved in AGENTS.md. This document is the implementation brief for subsequent work, not permission to deploy or change the live website. No production forms or payments were submitted during discovery.

### Brand and audience

Indian IHM is the Indian Institute of Hotel Management in Kolkata. The institution markets education in hotel management, hospitality management, culinary management, and hospital management. Its audiences include prospective students, parents, graduates considering postgraduate study, and industry recruiters. The website should help visitors understand programmes, assess practical training and career opportunities, contact admissions, and apply.

The About page emphasizes practical learning and industry exposure. Present those strengths with real campus imagery and documented examples. Do not confuse this brand with similarly named hotel management institutions.

Public contact details observed on the Contact page and shared footer:

- Main telephone: +91 90514 75838. Contact page also lists +91 6291022602.
- Admissions email: admission@indianihm.com. Footer also lists admin@indianihm.com.
- Campus 1: EN-33, Sector V, Salt Lake City, Kolkata 700091; Webel More landmark.
- Campus 2: EN-14, Sector V, Salt Lake City, Kolkata 700091.

These are source observations, not independently verified operational details. Confirm them before launch. Keep approved contact data in one shared configuration.

### Discovery coverage and limits

Reviewed the homepage visually in a browser and inspected its navigation and computed styles. Read the About, four main course-family, admission application, admission process, Contact, Placement, Infrastructure, Events, application-kit, and Quick Pay pages. Inspected headings and response status for Industrial Training, Activities, Vineyard Visit, Grooming, Alumni Speaks, Industry Speaks, Student Speaks, FAQ, and Privacy Policy. Checked robots.txt and published XML sitemaps.

The blog listing returned an anti-bot interstitial through the research tool. Individual article bodies and all legacy pages have not yet been audited. This is a representative content and navigation review plus sitemap inventory, not a complete crawl or measured performance audit. Some hero/media sections appeared blank or delayed during browser inspection; establish reproducibility before treating that as a confirmed production defect.

Published sitemap inventory observed on 10 December 2026:

| Sitemap | Listed URLs | Migration implication |
| --- | ---: | --- |
| page-sitemap.xml | 67 | Includes current pages, older course pages, galleries, and utilities |
| post-sitemap.xml | 175 | Blog posts require an explicit migration disposition |
| category-sitemap.xml | 43 | Review archive value and inbound links |
| post_tag-sitemap.xml | 144 | Review duplication and search value before retaining or retiring |
| blocks-sitemap.xml | Not counted | Inspect reusable WordPress blocks; do not automatically publish them as pages |

The first four contain 429 URL entries. Entries are not proof of indexation, traffic, uniqueness, or current relevance. The application-kit route `/payment/` was observed in the header but was absent from the page sitemap. Navigation, sitemaps, internal crawling, media inventories, and available Search Console exports must all contribute to the final route inventory.

### Problems and decisions identified

1. Course menu links use established family URLs plus fragment identifiers. Preserve those fragments; browsers do not send them to the server, so ordinary server redirects cannot repair a removed section ID.
2. Homepage cards link to `/hospitality-management-courses/` and `/hospital-management-course/`, while the menu uses longer URLs below. The short versions could not be retrieved through the research tool. Check their actual HTTP status and redirect behavior before deciding how to handle them.
3. Several course Apply Now links point to `newsite.indianihm.com`. Determine the intended application destination and remove accidental staging-domain links in the rebuild.
4. Hotel and culinary diploma descriptions refer to two years while their duration fields say 12/18 months. Admissions must resolve this; do not silently choose a duration.
5. Qualification requirements vary between course families. Do not copy one course's eligibility to every programme.
6. The header advertises 2026 while the application page says 2026–27. Make the active intake explicit configuration, not an inferred calendar-year update.
7. The homepage's advertised course total differs from the 11 qualification options visible in the menu. Extra course pages also appear in the sitemap. Confirm the active catalogue before publishing totals or adding menu options.
8. Treat placement, scholarship, loan-success, rankings, recognition, and partnership claims as requiring current supporting evidence. Do not turn promotional language into guarantees.
9. The application-kit page advertises Rs. 500. Reconfirm the amount and fulfillment process before integration. Quick Pay depends on JavaScript; its provider, backend, and success flow remain unverified.
10. Existing robots.txt contains unusual legacy path exclusions unrelated to the institute's main content. Review them and regenerate a deliberate policy; this observation alone does not establish a security incident.
11. The current site exposes WordPress/Flatsome assets and carousel/animation dependencies. Migrate content and behavior into Astro components rather than copying plugin scripts and generated page-builder markup.

## Information architecture and route preservation

### Main navigation contract

Keep this order and wording. Desktop uses clear dropdowns, with a grouped programme mega-menu; mobile uses an accessible accordion drawer with the same destinations.

1. Home
2. About Us → Alumni Speaks, Industry Speaks, Student Speaks, Infrastructure
3. Programmes → Bachelors, Masters / MBA, Diploma
4. Curriculum → Industrial Training, Activities, Vineyard Visit, Grooming, Placement
5. Admission Form
6. Gallery → Events
7. Contact Us
8. Blog

Utility bar: telephone, active admission-intake CTA, Buy Application Kit, Quick Pay. Footer: campus/contact details, useful links, admission process, FAQ, Privacy Policy, and recent posts. Preserve verified social destinations; avoid overlapping floating widgets on small screens.

The current Programmes, Curriculum, and Gallery parents use `#`. Render these as real disclosure buttons with accessible names, expanded state, and controlled panels. About Us uses one dropdown trigger for both the label and chevron. Its first link, Institute Overview, preserves /about-us/. Do not invent empty landing pages merely to replace `#` links.

### Core routes and templates

| Destination | Existing path | Rebuild template / purpose |
| --- | --- | --- |
| Home | `/` | Brand, course discovery, evidence, admissions |
| About Us | `/about-us/` | Institution, approach, documented recognition |
| Alumni Speaks | `/alumni-speaks/` | Alumni profiles and optional video |
| Industry Speaks | `/industry-speaks/` | Attributed professional testimonials |
| Student Speaks | `/student-speaks/` | Student stories and optional video |
| Infrastructure | `/infrastructure/` | Facilities, labs, campus photography |
| Hotel Management | `/hotel-management-courses/` | Qualification sections and application links |
| Hospital Management | `/hospital-management-courses-kolkata-india/` | Qualification sections and application links |
| Hospitality Management | `/hospitality-management-courses-kolkata/` | Qualification sections and application links |
| Culinary Management | `/culinary-management-courses/` | Qualification sections and application links |
| Industrial Training | `/industrial-training/` | Practical training and industry exposure |
| Activities | `/activities/` | Workshops, excursions, competitions |
| Vineyard Visit | `/vineyard-visit/` | Educational visit content and gallery |
| Grooming | `/grooming/` | Communication and professional preparation |
| Placement | `/placement/` | Documented outcomes, recruiters, brochure |
| Admission Form | `/admission-application/` | Application submission |
| Admission process | `/hotel-management-admission/` | Steps, documents, selection, fees guidance |
| Events | `/events/` | Event index and links to migrated event pages |
| Contact Us | `/contact-us/` | Campus details, enquiry, map links |
| Blog | `/blog/` | Paginated article listing |
| Blog article | Existing root-level article slug | Retain each published article URL |
| FAQ | `/faq/` | Accessible questions and answers |
| Privacy | `/privacy-policy/` | Approved current policy |
| Application kit | `/payment/` | Preserve or integrate confirmed payment flow |
| Quick Pay | `/quick-pay/` | Preserve or integrate confirmed payment flow |
| Thank you | `/thank-you/` | Submission confirmation; noindex |
| Missing page | HTTP 404 | Useful recovery links; real 404 status |

This is the core route set, not the complete migration inventory. Legacy `/images/.../`, `/events/.../`, `/placements/`, `/students-says/`, older course pages, recruitment/career/media pages, category/tag archives, and downloads need individual retain/redirect/retire decisions. Do not automatically redirect these to the homepage or discard them because they are absent from the menu.

### Programme menu anchors to preserve

Each entry below is appended to its course-family path above. Keep the menu order: Hotel, Hospital, Hospitality, Culinary under Bachelors and Masters; Hotel, Hospitality, Culinary under Diploma.

| Family | Bachelors | Masters / MBA | Diploma |
| --- | --- | --- | --- |
| Hotel | `#bachelors-hotel-management` | `#masters-in-hotel-management` | `#diploma-in-hotel-management` |
| Hospital | `#bachelors-in-hospital-management` | `#masters-in-hospital-management` | Not present in current menu |
| Hospitality | `#bachelor-in-hospitality-management` | `#masters-in-hospitality-management` | `#diploma-in-hospitality-management` |
| Culinary | `#bachelor-in-culinary-management` | `#masters-in-culinary-management` | `#diploma-in-culinary-management` |

These are observed link targets; implementation must verify that every target exists. Use `scroll-margin-top` to clear the sticky header. Keep all programme content in the rendered HTML even if tabs or filters enhance its presentation. Distinguish Hospital Management from Hospitality Management throughout content and search metadata.

## Visual design and motion plan

### Brand direction

Preserve the logo and indigo/gold recognition. Build a modern institutional website with generous spacing, strong hierarchy, authentic campus photography, readable programme information, and clear admissions actions.

Observed computed colors include indigo `#29166E`, brighter indigo `#2C1385`, and gold `#E2B23D`. These are initial reference tokens, not a complete official brand specification. The existing body and heading font resolves to Lato in the inspected elements.

Proposed implementation:

- Indigo header accents and major section backgrounds; gold primary actions with dark text.
- White and warm neutral content surfaces, restrained borders, and subtle shadows.
- Retain Lato as the initial body font; evaluate a complementary heading face only if it improves the design. Limit font weights and self-host licensed WOFF2 assets.
- Fluid typography, approximately 16–18px body text, comfortable line lengths, a 1200–1280px maximum content width, and a consistent spacing scale.
- Real students, kitchens, service labs, campus facilities, and placements as the visual focus. Do not invent campus photographs, endorsements, or recruiter relationships.
- Consistent image crops, reserved aspect ratios, modest rounded corners, and accessible contrast. Gold is an accent, not low-contrast body text on white.
- Test layouts from 360px mobile through wide desktop. Use responsive content, not a desktop composition squeezed into a phone.

### Homepage composition

1. Compact utility bar and sticky main header with the preserved navigation.
2. Fast-loading photographic hero: clear institution/location heading, concise value proposition, configured intake, Apply Now and Explore Programmes actions.
3. Small evidence strip using only approved institutional facts.
4. Four course-family cards with qualification guidance and direct links.
5. Why Indian IHM: practical learning, facilities, and student support supported by real content.
6. Training and placement feature with specific documented examples and a brochure link.
7. Campus facilities preview with authentic photography.
8. Alumni, student, and industry stories with clear attribution; optional click-to-play videos.
9. Events/student-life preview and recent articles.
10. Admissions steps, relevant FAQs, and contact/admissions CTA.
11. Full footer with consistent contact information and useful links.

Keep the first screen useful without waiting for a carousel or animation. Preserve existing content intent while reducing repetition and making sections easier to scan.

### Page template requirements

- Course family: introduction, qualification jump links, separate eligibility/duration/curriculum/career sections, relevant facilities/training, FAQs, application action. Unknown fees or qualifications stay out of published copy until confirmed.
- About/facilities: concise narrative, evidence, photo grids, captions, related links.
- Stories: portrait, name, role, organization, source and date where known; preserve attribution and exact approved quotes.
- Events: dated cards, event detail, accessible gallery/lightbox, related events.
- Articles: title, author/reviewer where available, genuine publish/update dates, readable body, related courses and posts, breadcrumbs, optional table of contents for long articles.
- Admissions: explain process and required information before the form; distinguish application from payment and from confirmed admission.
- Contact: both campuses, consistent phone/email, directions, enquiry form, and deferred map embed.

### Smooth opening and interactions

Use browser-native cross-document view transitions as the initial enhancement for the static multi-page site, with regular navigation as the fallback. Evaluate Astro `ClientRouter` only if persistent state or a demonstrated interaction requires it. Follow the installed Astro version's documentation.

- Page transitions: gentle 180–250ms fade; optional short vertical movement.
- Menu/drawer transitions: approximately 150–220ms; clear focus and touch behavior.
- Below-fold reveals: optional 300–450ms opacity/transform animation, at most a small displacement, once per section.
- Content is visible by default. Enhancement failure must never leave sections hidden.
- Respect `prefers-reduced-motion`; disable nonessential movement and smooth scrolling.
- Avoid intro preloaders, scroll hijacking, heavy parallax, and forced autoplay video.
- Prefer small CSS/native JavaScript interactions. No large animation library without a specific justified need.
- Test deep links, back/forward, focus, scroll restoration, forms, and analytics through page transitions. If ClientRouter is introduced, reinitialize listeners safely without duplication and keep payment flows on full navigations where needed.

## Astro implementation architecture

### Existing repository

The homepage uses Astro 7, React 19, Tailwind 4 and shadcn/ui. Node >=22.23.4 is required. The shared layout imports `src/styles/global.css`. Navigation uses React. The homepage FAQ uses native HTML details elements.

Pre-existing local changes were observed in astro.config.mjs, package.json, package-lock.json, tsconfig.json, and src/styles/. Preserve these changes and inspect them before editing related files.

### Page assets

When working on a page, migrate its media from public into src/assets/<section>/, grouped by page and purpose. Use astro:assets for images and imported URLs for videos and downloads. Keep reusable assets shared. Preserve legacy public URLs where needed and verify the production build. Migrate other pages as they are touched.

### Folder-based routing

Use `src/pages/index.astro` for the homepage and `src/pages/<slug>/index.astro` for each static page. The five About routes share `src/layouts/AboutLayout.astro`. Blog listing starts at `blog/index.astro`, with subsequent pages in `blog/page/[page]/index.astro`. Keep `[article]/index.astro` at the pages root for existing article URLs. Keep the sitemap endpoint at `src/pages/sitemap.xml.ts`. Shared layouts and components belong outside the pages directory.

### Rendering and components

Use static generation for public marketing pages, courses, articles, events, and archives. Use Astro components for the shell and content. Add a React island only when an interaction meaningfully benefits from React; do not hydrate the whole page.

Proposed structure (files to create during implementation):

```text
src/
  layouts/             BaseLayout, ContentLayout, ArticleLayout
  components/
    navigation/        UtilityBar, Header, ProgrammeMenu, MobileNavigation, Footer
    home/              Hero, ProgrammeGrid, CampusPreview, AdmissionsCTA
    content/           CourseSection, StoryCard, EventCard, ArticleCard
    ui/                Button, Breadcrumbs, Accordion, VideoFacade, Gallery
    seo/               SEOHead, StructuredData
    forms/             ApplicationForm, ContactForm
  data/                site.ts, navigation.ts, redirects.ts
  content/             programmes/, pages/, posts/, events/, stories/
  content.config.ts
  pages/               Existing public paths and explicit generated content routes
  styles/              global.css, tokens.css, motion.css
  assets/              Optimized approved local images
public/                Favicons, approved downloads, robots.txt
scripts/               Import, route-inventory, and migration-validation tools
```

Use explicit legacy path fields for imported posts/events. A catch-all generator may preserve legacy paths, but must fail on collisions with explicit pages. Keep route policy and redirects in a single auditable manifest.

### Content model and editorial workflow

Start with version-controlled content collections and validated schemas. Separate content from presentation. If staff require direct editing, evaluate an editorial CMS or read-only WordPress export/import after confirming their workflow; do not make a CMS mandatory for the initial preview.

| Model | Key fields |
| --- | --- |
| Site settings | Brand, canonical domain, contacts, campuses, socials, active intake, CTA destinations |
| Programme | Family, qualification, existing path/anchor, duration, eligibility, syllabus, careers, fees if approved, source, review status |
| Article | Legacy path, title, summary, author, publication/update dates, category/tags, image, body, SEO |
| Event | Legacy path, title, date, description, gallery, captions |
| Story | Person, role, organization, quote, portrait/video, attribution, verification |
| Page SEO | Title, description, canonical, social image, indexability, breadcrumb data |
| Migration row | Old URL, status, title, canonical, destination, retain/redirect/retire, reason, validation |

Use `sourceUrl` and review status for migrated facts. Validate required fields, duplicate slugs, references, broken images, and invalid dates during builds. Draft/unverified material must not leak into production pages. Keep genuine publication dates rather than resetting all articles to launch day.

### Forms, payment, and integrations

Inventory the existing form fields and delivery backend before replacing them. The application page collects course, name, mobile, email, address, birth date, and qualification. Contact collects identity/contact details and enquiry information. Confirm required fields with admissions and avoid adding unnecessary sensitive data.

- Use native labels, field types, autocomplete, accessible errors, pending/success/failure states, and preserved input on errors.
- Provide server-side validation, spam protection, rate limits, environment-held credentials, and a confirmed delivery destination. UI success appears only after backend acceptance.
- Public pages can remain static while a selected host function or separate service handles submissions. If using Astro server endpoints/actions, configure the required adapter/runtime deliberately.
- Keep personal form data out of analytics, URLs, client logs, and source control. Add suitable privacy/consent copy matching actual processing.
- Test delivery, validation, timeouts, duplicate submissions, and retry behavior in a controlled test environment.
- Identify payment provider, merchant account, callback/webhook behavior, receipt flow, amount rules, and kit delivery ownership before implementing payments.
- A same-domain link to the old `/payment/` will break when the domain switches unless a deliberate route proxy or separate backend retains it. Resolve that deployment dependency before cutover.
- Use provider-hosted checkout and verified server callbacks if rebuilding payment integration. Never simulate successful payment or collect card data in custom static forms.
- Audit analytics/tag-manager scripts and load only required integrations. Track meaningful successful submissions, course/application clicks, phone clicks, and payment handoffs without duplicating page views.

## SEO and migration plan

### Preserve existing search value

1. Export all sitemap URLs and crawl internal links, pagination, legacy aliases, PDFs, and images. Add Search Console landing pages/backlinks and analytics data when access is available.
2. Record existing status, title, description, H1, canonical, robots directives, key content, and inbound internal links for each URL.
3. Give every in-scope URL a retain, equivalent redirect, or deliberate retirement decision. Preserve existing paths by default, including root-level blog slugs and course fragments.
4. Use real server/CDN 301 or 308 redirects for changed URLs, with no loops or unnecessary chains. Astro configuration alone is not proof that a static host returns HTTP redirects; verify deployed response headers.
5. Preserve useful downloads/media URLs or redirect them individually. Fix accidental links to old/staging domains.
6. Do not bulk redirect removed articles to the homepage. Use a genuinely equivalent destination or an intentional 404/410 when content is retired without a replacement.
7. Keep useful category/tag archives with unique context and crawlable pagination. Review low-value duplicates using evidence; do not automatically delete all archives or index every filter combination.
8. Refresh the inventory immediately before content freeze and migrate changes made after the initial export.

This follows Google's migration guidance. Ranking stability cannot be guaranteed; preserving routes/content, validating redirects, and monitoring results reduce migration risk.

### Page-level and technical SEO

- Render meaningful content and navigation in HTML without requiring client JavaScript.
- Set the production origin explicitly to `https://indianihm.com`; confirm preferred www/non-www and slash policy and enforce it at hosting level.
- Unique, descriptive page titles and descriptions, a clear primary H1, logical headings, and contextual internal links. Avoid repetitive keyword stuffing or unsupported “best” claims.
- Self-referencing canonical URLs for indexable pages; implement archive/pagination canonicals deliberately. Query-based filters must not create uncontrolled indexable duplicates.
- Supply Open Graph/social metadata, useful image alt text, descriptive image names, favicons, and an appropriate share image.
- Generate XML sitemap(s) from canonical indexable routes. Include valid modification dates only when known. Exclude drafts, redirects, error pages, payment callbacks, and confirmation pages.
- Replace robots.txt with explicit intentional rules and an absolute sitemap reference. Robots blocking is not a substitute for noindex; pages requiring noindex must be crawlable for that directive to be read.
- Protect staging from public indexing; confirm production has no inherited staging noindex or site-wide robots block at launch.
- Use relevant JSON-LD: EducationalOrganization or CollegeOrUniversity when appropriate, BreadcrumbList, Article/BlogPosting, and factual Course data. Keep entity IDs consistent and metadata aligned with visible content.
- Validate schema against current standards and Google's applicable feature guidance. Structured data does not guarantee rich results; do not promise FAQ or course rich results without checking current eligibility.
- Strengthen Kolkata/Salt Lake relevance through truthful location and course information. Keep business name, addresses, phone, map links, and verified profiles consistent.
- No mass-produced locality pages, invented affiliations, fabricated ratings, or misleading scholarship/placement promises.

### Performance and accessibility acceptance targets

Targets must be measured; they are not claims about current or guaranteed future scores.

- Field Core Web Vitals at the 75th percentile: LCP <=2.5s, INP <=200ms, CLS <=0.1. Evaluate after sufficient real traffic; lab tools alone do not establish these field results.
- Mobile Lighthouse target >=90 Performance and >=95 Accessibility/SEO on representative templates using a documented test profile. Also perform manual checks.
- Initial first-party JavaScript budget: aim <=100KB compressed on marketing pages. Track third-party costs separately and include them in final end-to-end performance tests.
- Hero image target around <=250KB at the chosen display size, responsive AVIF/WebP where suitable, explicit dimensions, no lazy loading for the primary LCP image.
- Lazy-load below-fold media; use click-to-load video/map facades. Subset fonts and avoid unnecessary font weights. Reserve image/video dimensions to prevent layout shifts.
- WCAG 2.2 AA as the accessibility implementation target: keyboard navigation, visible focus, useful landmarks, skip link, suitable contrast, labelled controls, accessible errors, and captions/transcripts where available.
- Mobile touch targets should generally be at least 44px. Menus support touch/keyboard, Escape to close, focus return, and no hover-only access. Dialog drawers/lightboxes manage focus and background interaction correctly.

## Delivery phases and completion gates

| Phase | Work | Required completion evidence |
| --- | --- | --- |
| 0. Discovery baseline | Review live brand/navigation, core templates, repository, sitemap scope | This plan; explicit unresolved items below |
| 1. Migration inventory | Full route/content/media export, metadata baseline, content discrepancies, backend audit | URL manifest with a disposition for every discovered in-scope URL; approved core facts |
| 2. Design foundation | Tokens, responsive shell, menus, footer, homepage, one course page | Working desktop/mobile preview matching brand and navigation; keyboard and motion review |
| 3. Core build | Remaining templates, course sections, admissions/contact UI, shared data | All core routes render; all menu destinations and anchors work |
| 4. Content migration | Articles, events, stories, archives, assets, legacy pages/downloads | Import reconciliation against inventory; broken-link and collision checks pass |
| 5. Integrations and SEO | Forms, payment continuity, metadata, schema, sitemap, redirects, analytics | Tested submission delivery/payment sandbox flow; deployed redirect and metadata validation |
| 6. Quality review | Responsive, browser, accessibility, SEO, performance, content | Acceptance checks below pass; remaining exceptions documented |
| 7. Launch and monitoring | Backup, content freeze/delta import, production cutover, smoke checks | Working applications/contact/payments, crawlability, rollback readiness, baseline comparison |

Recommended first implementation slice: the brand tokens, shared navigation/footer, redesigned homepage, and one complete hotel-management page. Establish a convincing reusable design before migrating all 175 articles.

### Required validation before launch

- Run the production build and appropriate Astro/type checks with installed tooling; fix blocking errors.
- Crawl the built and staged website; compare generated pages and redirects with the migration manifest. Check for missing route/anchor targets, broken assets, old-domain links, duplicate metadata, and orphaned pages.
- Verify each main menu item and every programme anchor on direct load and after navigation.
- Test representative home, course, article, events, application, contact, and payment pages on mobile and desktop in Chromium, Firefox, and Safari/WebKit where available.
- Exercise keyboard-only operation, screen-reader landmarks, reduced motion, JavaScript-disabled marketing content, and slow network/error states.
- Validate form delivery end to end in the test environment and payment success/failure/cancellation in the provider's sandbox. No live payment is needed for development validation.
- Validate canonical/indexability/schema/sitemaps on deployed responses, not only source templates. Confirm real redirect and 404 status codes.
- Reconcile migration counts and review a sample from each imported content type; preserve article dates, downloads, media associations, and captions.
- Check performance with final images/fonts/integrations enabled. Resolve material regressions before release.
- Ensure no unverified claims, placeholder text, fabricated stats, dead CTAs, or fake submission success remains.

### Launch and rollback

Select hosting after form/payment/runtime requirements are known. Use preview deployments for review. Back up the old content/media/database and preserve a restorable release. Freeze editorial changes briefly or run a final delta import. Prepare CDN/host redirect rules, caching, TLS, domain configuration, and runtime secrets before cutover.

At launch, verify homepage/course/article/admission/contact/payment routes, robots/canonicals/sitemap, asset loading, analytics, and real delivery via an agreed test. Roll back if core applications/payments fail, widespread 5xx/missing routes occur, or crawlability is accidentally disabled. Retain the previous deployment/backend until stability is confirmed.

After launch, compare organic landing traffic, indexed pages, crawl errors, conversions, and Web Vitals against the baseline. Suggested reviews: launch day, 48 hours, one week, and one month. These are planned manual review milestones; no recurring automation has been created. Submit the production sitemap through Search Console when access is available. Keep necessary migration redirects long term, following Google's recommendation of at least one year for moved URLs.

### Inputs still needed, without blocking initial design

- Approved logo files, campus/student photos, brochures, and any formal brand guidelines.
- Confirmed active programmes, awarding/affiliating bodies, eligibility, duration, fees, intake, scholarships, and current placement evidence.
- WordPress/content export or authorized read access for complete article/media migration; Search Console/analytics baseline if available.
- Form delivery destination/CRM and operational owner; payment provider, merchant setup, fulfillment process, and sandbox access.
- Hosting/domain access and editorial workflow preference before integration and launch.

Use the observed palette, current navigation, Astro static rendering, existing URL structure, and version-controlled content as working defaults. Continue design and component work while these inputs are gathered; do not invent missing business facts.

## Agent working rules for this rebuild

- Read this plan before making website changes. Keep navigation and route preservation as explicit acceptance criteria.
- Preserve the development-server and documentation instructions at the top of this file. Start development servers with `astro dev --background` and manage them with the documented commands.
- Respect pre-existing user changes. Keep content/data edits separate from generic component behavior where practical.
- Prefer reusable Astro components, validated content, small JavaScript enhancements, and progressive enhancement.
- Do not replace real programme details or student/industry evidence with generic filler. Record unresolved content in the migration inventory.
- Update this plan's status when milestones are actually completed; do not mark discovery as a completed full content migration audit.
- Report what changed, what was verified, and remaining launch dependencies. Keep the public website free of internal implementation commentary.

## Research sources

Reviewed on 10 December 2026; live content may change. Business facts above are observations of the institution's own pages, not independent certification.

- Brand and navigation: https://indianihm.com/
- Institution: https://indianihm.com/about-us/
- Courses: https://indianihm.com/hotel-management-courses/ ; https://indianihm.com/hospitality-management-courses-kolkata/ ; https://indianihm.com/hospital-management-courses-kolkata-india/ ; https://indianihm.com/culinary-management-courses/
- Admissions: https://indianihm.com/admission-application/ ; https://indianihm.com/hotel-management-admission/
- Contact and placement: https://indianihm.com/contact-us/ ; https://indianihm.com/placement/
- Campus/events: https://indianihm.com/infrastructure/ ; https://indianihm.com/events/
- Transactions: https://indianihm.com/payment/ ; https://indianihm.com/quick-pay/
- Inventory: https://indianihm.com/sitemap_index.xml ; https://indianihm.com/page-sitemap.xml ; https://indianihm.com/post-sitemap.xml ; https://indianihm.com/category-sitemap.xml ; https://indianihm.com/post_tag-sitemap.xml ; https://indianihm.com/robots.txt
- Astro routing: https://docs.astro.build/en/guides/routing/
- Astro components/styles/frameworks: https://docs.astro.build/en/basics/astro-components/ ; https://docs.astro.build/en/guides/styling/ ; https://docs.astro.build/en/guides/framework-components/
- Astro content: https://docs.astro.build/en/guides/content-collections/
- Astro transitions: https://docs.astro.build/en/guides/view-transitions/
- Search migration: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Web Vitals: https://web.dev/articles/vitals
