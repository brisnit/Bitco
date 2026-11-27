# Bitco — Intelligent Product Discovery Platform

A working prototype of a downhole drilling product-discovery and sales platform
for **Bitco Inc.** (Bakersfield, California). The centrepiece is **Bitco AI**: a
conversational intake that takes a messy, real-world description of a drilling
job and turns it into an organized, technically useful request a specialist can
act on.

The strongest moment in the product is a buyer typing something like:

> *"We are drilling a 17½-inch hole through hard, abrasive formation and our
> current bit is wearing too quickly."*

…and getting back a structured Job Profile, one to three candidate tool families
with stated reasoning, stated assumptions and stated gaps, and a one-click path
into a pre-filled quote request.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (Turbopack)
npm start          # serve the production build
npm run lint       # ESLint (flat config)
npx tsc --noEmit   # type check
```

Requires Node 20.9+ (built and tested on Node 24).

No environment variables, database, API keys or model provider are needed. The
prototype runs entirely on mock providers.

---

## What is real and what is not

| | |
|---|---|
| **Real** | Company name, address, phone, email and the West Coast inventory positioning — taken from Bitco's existing public information. |
| **Demonstration** | The 26-record product catalog, all availability statuses, and every Bitco AI recommendation. |
| **Pending Bitco approval** | Product taxonomy, application coverage, service offerings, resource articles, business hours, and the legal pages. |

**Email routing.** Every email CTA points at `site.inboxEmail` and shows an
action label rather than an address — no email address is rendered anywhere on
the site. `site.email` holds Bitco's published address for launch. Repointing
`inboxEmail` is the only change needed to redirect enquiries.

The register lives in two places, kept in step:

- `src/lib/content-flags.ts` — machine-readable
- `docs/CONTENT-VERIFICATION.md` — the checklist to work through with Bitco

Nothing on the site claims an inventory count, a shipping time, a certification
or a number of years in business.

---

## Architecture

```
src/
  app/                      Routes (App Router, server components by default)
    page.tsx                Home
    find-your-bit/          Bitco AI conversation experience
    products/               Catalog + filters
      [family]/             Category detail
        [product]/          Product detail with sticky quote panel
    applications/[slug]/    Buyer-job-shaped application pages
    services/  custom-tools/  about/  resources/[slug]/
    quote/                  Multi-step request with review step
    contact/  privacy/  terms/
    sitemap.ts  robots.ts  not-found.tsx

  components/
    ai/                     Console, prompt field, question card,
                            recommendation card, job profile, modes
    art/                    Original SVG figures (bit schematics, hero, logo)
    cards/                  Product, family, application, service, resource
    layout/                 Header, mobile nav, footer, mobile action bar
    products/               Filter explorer, product gallery
    quote/                  Multi-step quote form
    ui/                     Button, badge, field, notice, section, spec table

  lib/
    ai/                     Bitco AI engine (extract → questions → rules)
    data/                   Mock content: families, products, applications,
                            services, resources, labels
    providers/              InventoryProvider, LeadProvider,
                            ConversationProvider, KnowledgeProvider
    analytics.ts  seo.tsx  site.ts  types.ts  utils.ts  content-flags.ts
```

### Rendering strategy

Everything is a server component unless it needs interaction. Client components
are limited to: the header, the AI console and its parts, the product filter
explorer, the product gallery, the quote form, contact links (for analytics) and
the mobile action bar. The whole site prerenders — 68 static routes.

---

## Bitco AI

`src/lib/ai/` is a **deterministic rules engine**, not a language model. That is
a deliberate choice for a prototype: it is inspectable, it is free to run, it
never invents a specification, and it can be swapped for a real provider behind
a stable interface.

```
extract.ts     Free text → job-profile slots (diameter, formation, application,
               circulation, connection, depth, quantity, part number, timeline,
               location, performance symptoms)
questions.ts   Question bank + per-mode slot priority and core-slot definitions
rules.ts       Family scoring with a human-readable reason attached to every
               adjustment, plus label and availability assignment
engine.ts      Turn orchestration, mode escalation, safety deferral, disclaimers
```

### Conversation modes

1. Find a bit
2. Replace an existing tool
3. Diagnose a performance problem
4. Request a custom solution
5. Upload a photo or specification sheet

The engine escalates mode on its own when the text warrants it, and says so —
mention lost teeth and it moves to diagnosis; give a part number and it moves to
replacement.

### Guardrails, by design

- **No fabricated availability.** `InventoryProvider.capabilities.verifiedStock`
  is false, so every availability statement is phrased as needing confirmation.
- **No operating parameters.** Asking for weight on bit, RPM, torque, pressure
  or a compatibility guarantee triggers an explicit deferral to a specialist.
- **No claimed image analysis.** Uploads produce a "document received" state and
  the assistant says plainly that it is not analysing the image.
- **Low confidence routes to a person.** If nothing scores above threshold, the
  engine returns a single "specialist review recommended" result instead of
  forcing a product family.
- **Assumptions are surfaced.** Missing connection, unstated circulation and
  unknown rig capability are listed on every recommendation card.
- Every recommendation carries `AI_DISCLAIMER` from `src/lib/site.ts`.

### Result labels

`Potential match` · `Likely fit` · `Specialist review recommended` ·
`Inventory confirmation required` · `Custom solution may be appropriate`

---

## Providers

Four interfaces in `src/lib/providers/types.ts`, wired in
`src/lib/providers/index.ts`. Nothing else in the app imports a mock directly.

| Provider | Mock | Replace with |
|---|---|---|
| `InventoryProvider` | `mock-inventory.ts` | ERP / inventory API |
| `LeadProvider` | `mock-leads.ts` | CRM + transactional email |
| `ConversationProvider` | `mock-conversation.ts` | LLM or agent provider |
| `KnowledgeProvider` | `mock-knowledge.ts` | CMS |

See `docs/INTEGRATION.md` for the contract each one has to satisfy and the
suggested order of work.

---

## Design system

Tokens are defined once in `src/app/globals.css` under `@theme` (Tailwind v4):
colour, typography, radius, shadow, container widths, motion easing and
breakpoints.

Visual direction follows the client-approved **BITCO v7.7.3 trade show
backdrop** ("premium rustic industrial"): dark architectural steel, weathered
navy-and-copper tools, blue key light left, warm light right.

- **Logo** — the approved lockup (BITCO / DRILLING TOOLS / orange rule), built
  from the original outlined vectors with the exact print-layout geometry.
  `components/art/logo.tsx`; files in `public/brand/`. Favicon is the approved
  "B" glyph with the orange rule (`app/icon.svg`, `favicon.ico`, `apple-icon.png`).
- **Type** — Archivo (the backdrop typeface; display uses its width axis,
  semi-condensed) + Inter (body) + Roboto Mono (part numbers), via `next/font`.
- **Colour** — BITCO Navy `#1E3263`, BITCO Orange `#FF6100`, deep steel
  `#101722`, charcoal `#1B222C`, weathered copper `#956B4D`, machined steel
  `#B8BEC5`, off-white `#F4F3EF`. Token *names* are unchanged from the
  prototype so every component re-skins from `globals.css`.
- **Imagery** — web derivatives of the approved backdrop assets, generated by
  `../tools/build_web_brand_assets.py` (read-only on the frozen sources):
  transparent product photos (`public/products/`), atmosphere plates and a new
  hero composition (`public/scenes/`), OG image. `lib/media.ts` maps photos to
  families and products — a photo is only used for the family it depicts;
  drag, hammer, RC, stabilizer, reamer and custom families keep their SVG
  schematics until approved photography exists. Product photos are captioned
  as family-representative.

### Accessibility

- **axe-core: zero violations** across all 13 primary pages plus the AI console
  with results, the mobile navigation and the product filter drawer
  (WCAG 2.0/2.1 A and AA rulesets).
- Orange text on light surfaces uses `#A84000` (5:1+); filled orange buttons
  use ink-on-orange (6.4:1) so the brand orange stays at full strength.
- Availability and urgency are never communicated by colour alone — every status
  carries a distinct icon and its full text label.
- Visible 3px focus rings everywhere, amber on dark surfaces.
- Semantic headings, labelled form fields, an error summary that takes focus,
  and preserved input on validation failure.
- `aria-live="polite"` announces new assistant output without moving focus; the
  conversation only auto-scrolls when the reader is already near the bottom.
- Full `prefers-reduced-motion` handling.

### Mobile / field use

- Persistent **Call Bitco** and **Ask Bitco AI** bar on small screens.
- 44px+ tap targets; 16px inputs to prevent iOS zoom-on-focus.
- Searchable combo inputs instead of long dropdowns for formation and
  connection.
- Photo capture/upload from the conversation and the quote form.
- Conversation and quote drafts persist in `sessionStorage`, so a tapped link
  does not lose the work.
- No page scrolls horizontally at 390px, 768px or 1440px (verified).

---

## Analytics

All events route through `track()` in `src/lib/analytics.ts`, which pushes to
`window.dataLayer` and records to `window.__bitcoEvents` for demonstration.
Implement `sendToVendor` to connect GA4, Segment, PostHog or similar.

Instrumented: `ai_conversation_started`, `ai_prompt_chip_selected`,
`ai_mode_selected`, `ai_question_answered`, `ai_recommendation_viewed`,
`ai_request_prepared`, `product_filter_used`, `product_viewed`, `quote_started`,
`quote_step_completed`, `quote_submitted`, `phone_clicked`, `email_clicked`,
`urgent_request_selected`, `file_uploaded`, `specialist_contact_requested`,
`resource_opened`.

---

## SEO

- Per-page metadata via `pageMetadata()`; Open Graph and Twitter cards.
- Structured data: `Organization`, `LocalBusiness`, `WebSite`, `BreadcrumbList`,
  `Product`, `FAQPage`, `Article`.
- `Product` deliberately ships **without an `offers` block** — there is no
  verified price or stock to declare. Add it only when a real inventory provider
  supplies both.
- `LocalBusiness` deliberately omits `openingHoursSpecification` rather than
  guessing.
- `sitemap.xml` and `robots.txt` are generated from the content modules.

---

## Documentation

- `docs/CONTENT-VERIFICATION.md` — what Bitco has to confirm, page by page
- `docs/ASSUMPTIONS.md` — every assumption made, and why
- `docs/INTEGRATION.md` — connecting inventory, CRM, email, file storage,
  analytics, an LLM provider and authentication for a future customer portal

---

## Known limits of this build

- Bitco AI is a rules engine; it does not generate free-form language.
- Uploaded files are recorded but not stored or analysed.
- Quote submissions are simulated — nothing is transmitted.
- The catalog is 26 illustrative records, not Bitco's inventory.
- There is no authentication and no customer portal yet; the provider
  boundaries are laid out so one can be added without restructuring.
