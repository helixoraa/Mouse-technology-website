# Redesign plan: "Moauj Design – Asbaat" (December 2026)

Source: the design pack in `~/maouaj-redesign/` (Figma export by Asbaat, 2026-12-10): `DESIGN.md`, `screens/*.md`
outlines, `tokens.css`, `logo/`, `videos/`. The pack itself is **not** in git; only the optimised files the site uses are
copied into `client/public/`.

Branch: `redesign/asbaat-2026-12`.

## How the site is built today (what stays)

- `client/` React 18 + Vite + Tailwind. Routes come from `client/src/lib/routes.ts` (`PUBLIC_ROUTES`), which also drives
  the build-time SEO HTML files and `sitemap.xml`. `/admin/*` is the admin portal (lazy-loaded, own layout).
- All page text comes from the API: `GET /api/pages/:page` returns ordered, admin-editable sections
  (`PageSection.content` JSON), plus the collections `services` (product / planned / business), `team`, `faqs`, `posts`
  and `site` (nav, footer, email, offices, SEO). The redesign keeps every one of these sources: the new components read
  the same section keys and fields. Fields the design adds (chips, step texts, card captions…) are new **optional**
  fields with the design text as the fallback, so the admin JSON editor can change them and old data still renders.
- Forms: the inquiry form (`ContactForm`, POST `/api/leads`, zod schema shared with the API, honeypot + timing check) is
  kept as is and restyled. There is no waitlist/newsletter form in this codebase.
- Static build (`VITE_STATIC_CONTENT=true`) keeps working (content snapshot + email/phone box instead of the form).

## Global changes

| Area              | Change                                                                                                                                                                                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tokens            | `tokens.css` → CSS custom properties in `client/src/index.css` + Tailwind theme (`brand.*`, `surface.*`, `text.*`, `ext.*`, radius 12/18/22/24/29/pill, spacing 4…96). Old tokens stay only because the admin portal and legal pages use them.                                                |
| Fonts             | Self-hosted woff2 (latin subset) in `client/public/fonts/`: Sora 400/600/700, Roboto Mono 400/600, Inter 500/600. Manrope removed. Metric-matched fallbacks to avoid layout shift.                                                                                                            |
| Logo              | New "twin peaks" mark: header (`lockup-dark-bg` mark + "Maouaj"), footer, favicon.svg/.ico, 192/512 + maskable icons, apple-touch-icon, OG share image (`og-image.jpg` regenerated with the new lockup).                                                                                      |
| Header            | `navigation.md`: fixed, 81px, logo + 6 links (Products, Projects, Our Focus, About, Team, Blog) + white "Contact Us" pill. Labels come from `site.nav`; the `/contact-us` entry is rendered as the pill. Mobile: menu button + full-width sheet.                                              |
| Footer            | `footer.md`: navy with glow, logo + tagline, columns Company / Products / Contact (email, office phones, Contact Us) / Legal, copyright, giant "Maouaj" word-mark. Columns from `site.footer`; the Contact column from `site.email` + offices.                                                |
| Shared sections   | `sections.md`: "Let's talk" (black band, robot hands, 2 buttons) = every page's `cta` section; "Contact form" (Talk to the MAOUAJ team + email/office cards + form) is shown before the footer on every page except Contact (its own form section) — content from the Home `contact` section. |
| Buttons / toggles | `buttons.md` (Primary, White, Dark, Outline + hover), `toggles.md` (segmented pill toggles) → `ui/Button.tsx`, `ui/SegmentedToggle.tsx`.                                                                                                                                                      |
| Inner-page hero   | navy, glow ellipses, grid image, mint-dot chip, SemiBold 64–77 heading with gradient accent words, lead 18, white + outline buttons. → `layout/PageHero.tsx` (rewritten).                                                                                                                     |

## Screen → page / component map

| Design screen (outline)                                                                                                                              | Route (unchanged)                                                                                | Page             | Sections / components                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home (`home.md`)                                                                                                                                     | `/`                                                                                              | `HomePage`       | `hero` → HeroSection (video bg `pay-card-on-bus`, avatars "Built for people on the move", 81px heading) · `products` → ProductsSection (2 large product cards with step chips, check list, video frame) · `busfare` → BusFareSection ("Cashless bus fare platform" overview with the route map illustration) · `payment` → PaymentSection ("Send money in just four steps", globe + numbered steps) · `focus` → FocusSection (Move / Pay / Trade dark cards) · `projects` → ProjectsSection (Portfolio carousel, `interactive.md` slides 1–6, prev/next + dots; cards from `services`) · `faq` → FaqSection (accordion, open state per `interactive.md`) · `blog` → BlogSection (6-tile mosaic of posts) · `cta` → Let's talk · `contact` → Contact form section |
| Products — Bus fare / Money transfer (`products-*.md`)                                                                                               | `/our-products` (tab), `/our-products?product=money-transfer` and `#payment` open the second tab | `ProductsPage`   | `hero` → PageHero ("Our products · 2 in development, 2 planned") · product toggle (`toggles.md`) · `busFare` / `payment` → ProductFeature (title, subtitle, description, video frame, "What we are going to develop" bento of 5 capability cards with UI mock-ups, journey steps with phone mock-ups) · `planned` → kept below the tabs as a compact "More technology to come" row (not in the design; its content is admin-editable and must stay) · `cta`                                                                                                                                                                                                                                                                                                      |
| Projects — In development / Planned / Existing businesses (`projects-*.md`)                                                                          | `/our-projects` (tab; `#planned`, `#existing` open the other tabs)                               | `ProjectsPage`   | `hero` · category toggle with counts · project cards (image, status dot, title, summary, tags, arrow) from `services` by category (`main`/`planned`/`existing` section headers kept for the accessible names) · `cta`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Our Focus (`our-focus.md`)                                                                                                                           | `/our-vision` (new alias `/our-focus` redirects here)                                            | `VisionPage`     | `hero` · `vision-mission` → bento (photos, vision/mission cards, logo tile, counts) · `pillars` → Focus honeycomb (`interactive.md`, hover/click a hexagon changes the card) · `roadmap` → "Where we begin" 4 steps with phone concept screens · `cta`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| About (`about.md`)                                                                                                                                   | `/about-us`                                                                                      | `AboutPage`      | `hero` · `areas` (+ `who-we-are` heading text) → 6 cards with mini illustrations · `purpose` → "The purpose behind our products" illustration · Let's talk (from Home `cta`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Team (`team.md`)                                                                                                                                     | `/our-team`                                                                                      | `TeamPage`       | `hero` → floating portraits + "Meet the Team" 144px gradient heading · `leadership` → founder card · `team-carousel` → member cards (photo, role, name, bio, tags) from `team` · Let's talk                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Blog — All / Product explainers / Company news (`blog-*.md`)                                                                                         | `/blog` (filter state in `?category=`)                                                           | `BlogPage`       | `hero` · filter toggle with counts (categories from posts; "Product introduction" posts count as product explainers) · featured card + 2 + 3 grid · "More articles soon" · `cta`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Contact (`contact.md`)                                                                                                                               | `/contact-us`                                                                                    | `ContactPage`    | `hero` (buttons: Send an inquiry ↓, email) · Contact form section (`details` + `form`) · `topics` → "What to contact us about" (3 glass cards; clicking one preselects the form's area of interest)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| — (no design)                                                                                                                                        | `/privacy-policy`, `/terms-of-use`, 404, admin-unavailable                                       | Legal / NotFound | New PageHero, header and footer; body styles moved to the new tokens.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Design-system pages (`colour`, `typography`, `shadows-effects`, `radius-spacing`, `cover`, `cards`, `buttons`, `toggles`, `sections`, `interactive`) | —                                                                                                | —                | Implemented as tokens and shared components, not as pages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

### Content that differs from the design

Where the design text differs from today's CMS text, the design text is used: the seed files are updated, the
components fall back to it for new fields, and a new `content-fixes.ts --step=redesign` (dry run by default, only
replaces exact old values so admin edits are kept) brings an existing database in line: nav labels (Our Focus, About,
Team, Blog), footer column titles/links, page eyebrows, the FAQ heading accent, etc. Production is **not** touched by
this branch.

### Things the design adds

- Product toggle and project/blog filter toggles (client-side state, mirrored in the URL query/hash).
- Portfolio carousel, FAQ accordion states, Focus honeycomb (keyboard accessible).
- Background videos (see below), route map illustration, robot-hand "Let's talk" band, footer word-mark.
- `/our-focus` alias (client redirect + nginx/Caddy unchanged, the SPA handles it).

## Videos

Re-encoded with `ffmpeg-static` (H.264, `-preset veryfast -crf 26`, ≤1280 wide, sized to the frame, no audio,
`+faststart`) into `client/public/media/`, each with a JPEG + WebP poster. `ui/BackgroundVideo.tsx`: `muted autoplay
loop playsinline preload="metadata" poster`, rendered as the still poster only under `prefers-reduced-motion: reduce`
or when `navigator.connection` reports `saveData` / 2g / slow-2g.

No third-party brand, app, logo or foreign-language text may be readable anywhere on the site (pre-go-live rule), with
one exception decided by the owner: the bus-fare clip is shown unblurred (see the table).

| Clip (design pack)                                              | File stem in `/media` | Used on                                          | Treatment                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------- | --------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bus-street.mp4`                                                | `bus-street`          | Home hero                                        | Whole frame blurred (`gblur` sigma 7 at 1280): bus LED boards, road signs, lettering, plates and a car badge are unreadable. Navy gradients on top as before.                                                                                                                                                                     |
| `pay-card-on-bus.mp4`                                           | `bus-fare-tap-v2`     | Home bus-fare card, Products → Bus fare panel    | Original clip, **not blurred** (owner's decision after review): the reader's screen shows Russian text and the transport and bank logos. Re-encoded from the design pack the same way as the other clips, posters from the unblurred clip. New stem so cached copies of the earlier blurred `bus-fare-tap` files are never shown. |
| `pay-phone-cashless.mp4`                                        | `pay-phone-cashless`  | Home money card, Products → Money transfer panel | Checked: hands, a terminal and an out-of-focus shop; nothing readable.                                                                                                                                                                                                                                                            |
| `bus-passing.mp4`                                               | —                     | not used ("OMNIRIDE" on the bus)                 | —                                                                                                                                                                                                                                                                                                                                 |
| `pay-phone-terminal.mp4`, `stats-chart.mp4`, `stats-tablet.mp4` | —                     | not used                                         | —                                                                                                                                                                                                                                                                                                                                 |

The clip names in page content (`products/busFare.video` = `pay-card-on-bus`) are unchanged; `BackgroundVideo` maps
them to the file stems.

### Photos cleaned of third-party branding

Changed files get a `-v2` name (30-day caching on `/design` and `/uploads`), and the old files are removed from the repo.

- Design images: `route-map-v2` (Home bus-fare map: the Visa and Mastercard rows of the "Add money" card redrawn as
  neutral "Debit card" / "Credit card" rows with a card icon), `focus-bus-v2` (Our Focus: the bus operator's emblem
  blurred), `focus-terminal-v2` (Our Focus: the card reader's brand and screen and the wallet card blurred),
  `tap-card-v2` (Products → Bus fare, "Tap at the reader": was a third-party reader with Portuguese UI and a card brand;
  now the design's own validator frame with its screen text removed, only the green tick kept).
- Card and post photos (server/seed-media, client/public/content-images; applied to existing databases by
  `content-fixes --step=redesign`, only while a row still holds the old seed file):
  Cashless Bus Fare card (was a third-party ticket app and ticket machine) → the design's validator frame, as in the
  Figma card; Payment / Money Transfer card (another company's transfer app) → the design's card-handover frame from
  `pay-phone-cashless`; E-commerce and Ride-hailing cards (a third-party shopping app; a watermarked stock photo) → the
  in-house phone mock-ups of the Our Focus roadmap; hossainandmoallema.com card (shipping-line container lettering
  blurred); blog photos: KTK emblem on the bus, coach operator lettering, card-reader brand and wallet screens, a
  third-party shop's name and address bar, all blurred.
- Checked and unchanged: textile, team and founder photos, avatars, the floating card reader (home-blog-3), the
  animations, globe, hands, orbs, icons, contact background, OG image.

## Responsive

Breakpoints 360 / 768 / 1024 / 1440 with the same tokens. Desktop frames are 1440 with 60–120px gutters (content 1200–1320).
Below 1024: single-column stacks, headings scale with `clamp()`, toggles scroll horizontally inside their pill, bento
grids reflow to 1–2 columns, carousels become swipeable, header collapses into a menu.

## Quality results

Measured on 2026-12-11 against the local Docker preview (project `maouaj-redesign-dev`: nginx client, API and
Postgres built from this branch, content from the seed + `content-fixes.ts --step=redesign`).

| Check                                                                                                   | Result       |
| ------------------------------------------------------------------------------------------------------- | ------------ |
| `npm run lint` (eslint, max-warnings 0)                                                                 | pass         |
| `npm run typecheck` (server + client)                                                                   | pass         |
| `npm run spell` (cspell)                                                                                | pass         |
| `npm run build` / `npm run build:static`                                                                | pass / pass  |
| `npm test` (server, vitest, 7 files)                                                                    | 60 / 60 pass |
| Playwright smoke `npm run test:e2e -w client` (10 pages + `/our-focus` + 404, desktop 1440 and Pixel 7) | 26 / 26 pass |
| Horizontal overflow / console errors at 360, 375, 768, 1024, 1440 (12 URLs each)                        | none         |
| Contact forms (Home and Contact): validation, submit, lead stored; topic card preselects the interest   | pass         |
| Admin: sign-in, forced password change, every section opens without console errors                      | pass         |

**Lighthouse 12, mobile (simulated Moto G Power, slow 4G), Home `/`**, three runs:

| Run | Performance | Accessibility | Best practices | SEO | LCP   | TBT    | CLS |
| --- | ----------- | ------------- | -------------- | --- | ----- | ------ | --- |
| 1   | 92          | 100           | 100            | 100 | 2.8 s | 170 ms | 0   |
| 2   | 95          | 100           | 100            | 100 | 2.8 s | 80 ms  | 0   |
| 3   | 94          | 100           | 100            | 100 | 2.8 s | 110 ms | 0   |

Before the final fixes the same page scored 83 / 96 / 100 / 92. The changes that closed the gap: build-time
`modulepreload` of each page's chunk and `preload` of the API responses every page renders with (not in the static
build), a darker text blue `ds.blueText` #2F5DE0 for small blue text on light tints (the design blue #3B6CF6 is
4.0–4.5:1 there), and visually hidden link context on the "Learn more" links.

### Design parts not matched (and why)

- **Contact form fields:** the design has one "Full Name" field; the lead API stores first and last name, so the form
  keeps both (and the optional organization / area of interest / consent fields).
- **Small grey and blue text:** `--text-subtle` / `--text-muted` and #3B6CF6 fail WCAG AA at 11–13px; small text uses
  `ds.label` #667087 and `ds.blueText` #2F5DE0 instead. Dimmed "how it works" steps are at 50% opacity, not 15%.
- **Photos:** service, post and team images stay the real ones from the admin; the design's stock photos are not
  used for them.
- **Positions:** the outlines give sizes but no x/y, so the honeycomb, the floating Team portraits and the Contact
  topic cards around the ring are placed by eye. The Team hero's empty dark card is left out (with real photos it read
  as a missing one).
- **Route map / globe:** still images (the design's route animation and pins have no motion spec).
- **Mock-ups:** the bento cards and phone screens are built in HTML/CSS from the outlines, close but not pixel-exact.
- **Content edited in production:** `content-fixes --step=redesign` only replaces sections that still hold the old
  seed text; edited ones (e.g. the blog page size, a leadership photo on Blob) are kept and the pages use design
  fallbacks for any missing field.
