# Implementation plan: Sagar Digital Service front end

Based on `DESIGN_PROMPT.md` and `REQUIREMENTS.md`. Status: **awaiting approval, nothing built from this plan yet.**

## Decisions to confirm

The design prompt reads as if the project were new. It is not: the repo is a working storefront connected to the VentureKart API, with login, cart, checkout, eSewa and Fonepay. The plan assumes the recommended answer to each question.

| # | Question | Recommendation |
|---|----------|----------------|
| 1 | The prompt asks for demo data and no real backend. What happens to the live integration? | Keep it. Add a `demo` / `live` switch in the data layer. Build and review in `demo`; `live` keeps working. |
| 2 | Admin screens, when the CMS already lives in VentureKart? | Build them here as a demo-only prototype under `/admin`, switched off in `live`. They do not change the real shop. |
| 3 | An earlier brief included Token of Love A4 photo frames. They are not among the 12 categories. | Keep them as products under "Visiting Cards and Other Printing Products". |
| 4 | Business name: the requirements say "Sagar Digital Service"; `docs/cms-content.md` says "Saurav Design & Developer". | Use "Sagar Digital Service" in demo mode; the CMS name in `live`. |

Not covered here: the quotation and payment gateway cost comparison asked for in `REQUIREMENTS.md` sections 8 and 12. They are a separate document.

## 1. What exists and what will be reused

| Area | Exists | Plan |
|------|--------|------|
| Framework | Next.js 15.5 (App Router), React 19, Tailwind 4 | Keep |
| State and data | Redux Toolkit, sagas, SWR, `src/api/*` over two axios clients in `src/lib` | Keep. The demo switch goes in the two clients |
| Forms | react-hook-form, zod, `components/hook-form`, `components/upload`, react-dropzone | Reuse |
| Gallery | yet-another-react-lightbox, `components/lightbox`, Embla and Swiper | Reuse; new sliders use Embla |
| Motion | framer-motion, `components/animate` (lazy loading, reduced motion, variants) | Extend with shared timings |
| Feedback | sonner, react-hot-toast, `empty-content`, `loading-screen`, table and skeleton parts | Reuse; new toasts use sonner |
| Pages | All required public and account pages except Refund Policy | Restyle |
| Recent uncommitted work | Custom order, upload design, portfolio, track order, FAQ | Restyle, keep the logic and tests |

Problems to fix on the way:

- **Colours are hard-coded.** `.jsx` files hold 298 hex values in 83 files, and there are 727 Tailwind palette classes such as `bg-blue-600` across `src`.
- **Dark mode is a patch.** `theme/dark-mode.css` re-colours light classes one by one. It is removed file by file as pages move to tokens.
- **Inter is not loaded.** `global.css` maps the name "Inter" to local Arial.
- **Global transitions.** `button, a { transition: all }` conflicts with transform animation.

## 2. Stack and libraries

Keep the stack. Additions:

| Library | Use | Licence |
|---------|-----|---------|
| `lucide-react` | One icon set for new components | ISC |
| `react-colorful` | Admin colour picker | MIT |
| `@playwright/test`, `@axe-core/playwright` (dev) | Screenshots and accessibility checks | Apache-2.0, MPL-2.0 (test only, not shipped) |

- **Lenis: tried and removed.** It stopped the page short of the bottom and felt laggy. Native scrolling is used.
- **GSAP: not added.** framer-motion covers the list, and GSAP has its own licence rather than an open-source one.
- **shadcn/ui: not added as a whole.** Headless UI is already installed and covers dialogs and menus.
- **Fonts** (self-hosted with `next/font`, all OFL): Plus Jakarta Sans for headings, Inter for body, Caveat for small highlights.
- Licences are re-checked at install time and listed in `docs/licences.md`.

## 3. Design system

### Colour tokens

CSS variables in one file (`src/theme/tokens.css`), exposed to Tailwind with `@theme`. Components use `bg-surface` or `text-primary`, never a raw colour.

| Token | Light | Dark |
|-------|-------|------|
| `primary` | `#4338CA` | `#A5B4FC` |
| `secondary` | `#0E7490` | `#67E8F9` |
| `accent` | `#BE185D` | `#F9A8D4` |
| `bg` (smoky) | `#F3F4F7` | `#0F131A` |
| `surface` | `#FFFFFF` | `#171C26` |
| `glass` | white 60% | `#171C26` 60% |
| `text` | `#111827` | `#F3F4F6` |
| `text-muted` | `#4B5563` | `#A7B0BF` |
| `border` | `#E2E5EA` | `#2C3544` |

`on-primary`, `on-secondary`, `on-accent` and the gradients are derived from these, so an admin change reaches every button, link and highlight. Status colours (success, warning, error) are fixed.

**Presets:** Indigo Press (default), CMYK Bright, Emerald Studio, Crimson Signage.
**Admin theme screen:** picker per colour and per mode, live preview, publish, reset. Publishing is blocked below 4.5:1 for text and warned below 3:1 for large elements.

In `live`, the CMS currently supplies only `primary_color` and `secondary_color`. Accent and separate dark colours need new backend fields; until then they are derived.

### Motion tokens

One file, `src/components/motion/tokens.js`:

- Durations: 150 ms (hover), 250 ms (UI), 450 ms (reveal), 700 ms (hero).
- Easing: `[0.22, 1, 0.36, 1]` for entering, `[0.4, 0, 1, 1]` for leaving; one spring for drawers and cart.
- Primitives: `Reveal`, `Stagger`, `PageTransition`, `Parallax`, `Tilt`, `Counter`, `SmokeBackground`.

**Device tiers:** *full* on desktop; *lite* on phones and low-memory devices (static smoke, no tilt or parallax, smaller blur); *off* for reduced motion.

### Shared components (`src/components/ui`)

Header, footer, button, card, inputs, filter chips, gallery, lightbox, modal, drawer, toast, stepper, table, skeleton, empty state, price tag, status badge, file uploader.

### Data layer and demo content

- `NEXT_PUBLIC_DATA_SOURCE=demo|live`. In `demo`, the two axios clients answer from `src/demo` using the same response shapes, so pages and hooks do not change.
- All demo content sits in `src/demo` (images in `public/demo`), with `SOURCES.md` and `REPLACE_BEFORE_LAUNCH.md`.
- All 12 categories with 3 to 4 products each; all 8 portfolio categories; prices in NPR.
- Reviews, statistics and projects are labelled "Sample". Phone, email, bank and QR details are obviously fake.
- Images are self-made or CC0. Nothing from other businesses.
- `live` never falls back to demo content.
- Upload progress, coupons, orders and login are simulated in `demo` only. In `live`, features the backend does not support (design file upload, quotations, proofs, price calculator, guest online payment) stay hidden or keep their current behaviour.

## 4. Pages, layout and animation

Every page gets the glass header, footer, page transition, scroll reveal and skeletons. The table lists what is specific.

| Page (route) | Layout | Animation |
|------|--------|-----------|
| Home `/` | Hero, services, categories, featured products, custom upload, portfolio, why us, counters, testimonials, contact and WhatsApp | Full smoke, headline reveal, parallax, stagger, 3D tilt, counters, slider |
| Shop `/product` | Filter sidebar (drawer on phones), search, sort, grid | Layout transition on filter, card hover, fly to cart |
| Product `/product/[id]` | Gallery, size, material, quantity, price, add to cart, buy now, related | Image zoom, price change, fly to cart |
| Services `/service`, `/service/[slug]` | Service cards, process, FAQ, quote button | Stagger, hover lift |
| Custom order `/custom-order` | Stepper: service, size and material, design, details, review | Step slide, upload progress, success tick |
| Upload design `/upload-design` | Drop zone, accepted formats, notes | Drag highlight, progress |
| Portfolio `/portfolio` | Category chips, image grid | Filter transition, full-screen preview |
| About `/about-us` | Story, values, process, team | Parallax, counters |
| Contact `/contact-us` | Form, map, WhatsApp, hours | Field focus, success state |
| Cart `/cart` and drawer | Items, quantity, coupon, total | Drawer spring, quantity roll, row removal |
| Checkout `/checkout` | Contact, address, payment (COD, bank, QR, gateway, WhatsApp), summary | Minimal: step fade only |
| Login, Register `/auth/*` | Centred glass card | Card entrance, soft smoke |
| My Account `/profile` | Tabs: profile, addresses, security | Tab fade |
| My Orders `/order`, `/order/[id]` | List and detail | Skeletons, status badges |
| Track order `/track-order` | Order number form, timeline | Timeline draw |
| FAQ `/faqs` | Search and accordion | Accordion height |
| Privacy `/policy`, Terms `/terms`, Refund `/refund-policy` (new) | Reading layout, contents list, "Draft for client review" notice | Page fade only |
| 404 | Message, search, links | Drifting smoke |
| Admin `/admin/*` | Sidebar with: dashboard and reports, products, categories, stock, orders, custom requests and design downloads, customers, coupons, portfolio, banners, reviews, contact details, theme | Calm: fades only, no smoke or tilt |

## 5. Build order

| Stage | Work | Done when |
|-------|------|-----------|
| 0 | Commit the current uncommitted work, then branch `redesign` | Clean starting point |
| 1 | Tokens, fonts, motion primitives, shared components, demo data layer, demo content for Home, header and footer | A `/styleguide` page shows every component in both modes |
| 2 | Home page | **You approve it. No further pages before that.** |
| 3 | Shop, product details, cart, checkout | A demo purchase works from start to finish |
| 4 | Custom order, upload design, track order, portfolio, services | A demo custom order works from start to finish |
| 5 | Auth, account, orders, about, contact, FAQ, legal pages, 404; rest of demo content | No empty page or section |
| 6 | Admin prototype, including theme editor | Theme publish and reset update the demo site |
| 7 | Remove old colour overrides and unused code; full checks; replacement list | Checks below pass |

## 6. Checks

Run at the end of each stage.

| Area | How | Target |
|------|-----|--------|
| Responsiveness | Screenshots at 360, 390, 768, 1024 and 1440 px | No horizontal scroll or overlap; touch targets at least 44 px |
| Colour modes | Same screenshots in light and dark, and each preset | No unreadable text, no flash on load |
| Accessibility | axe on every page, keyboard-only pass, reduced-motion pass | No serious or critical issues; WCAG AA contrast |
| Performance | Lighthouse mobile on a production build | Performance 85+, LCP under 2.5 s, CLS under 0.1 |
| Smoothness | 4x CPU throttling, then a real mid-range Android phone | Near 60 fps on Home and Shop |
| Behaviour | Existing `node --test` files plus Playwright flows for cart, checkout, custom order and theme | All pass |
| `live` mode | Smoke test of browsing, login and cart against the API, without placing orders | No regression |

Production builds run in a copy of the project, because `next build` and `npm run dev` share `.next`.

The real-phone test needs a device on your side. Everything else can be run here.
