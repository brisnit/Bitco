# Content Verification Checklist

Work through this with Bitco before the site goes live. Every row is either
confirmed, corrected, or removed — nothing ships unverified.

Machine-readable companion: `src/lib/content-flags.ts`.

Legend: **V** verified from Bitco's existing public information · **P** pending
Bitco confirmation · **D** demonstration data that must be replaced.

---

## 1. Company facts

| Status | Item | Where | What to confirm |
|---|---|---|---|
| V | Bitco Inc. | `src/lib/site.ts` | Correct legal entity name for the footer and structured data. |
| V | 5528 Gusher Court, Bakersfield, CA 93308 | `src/lib/site.ts` | Is this the shipping/receiving address? Is will-call available? Any suite number? |
| V | 661.834.4348 | `src/lib/site.ts` | Does this reach a person outside business hours? Should urgent requests use a different number? |
| V | Sales@BitcoBits.com | `src/lib/site.ts` (`email`) | Bitco's published address. Currently **not used anywhere** — see email routing below. Which inbox should receive quote requests and urgent flags at launch? |
| P | Email routing inbox | `src/lib/site.ts` (`inboxEmail`) | Every email CTA points here while the prototype is under review. Repoint at Bitco's inbox before launch — it is the only change needed. |
| P | Business hours | `src/app/contact/page.tsx` | Currently stated as unpublished. Supply hours, time zone and after-hours handling. |
| P | Service area | site-wide | "West Coast" is used as positioning. Confirm the states Bitco ships to and whether any should be named. |
| P | Social profiles | footer | None are linked. Add `sameAs` entries to `organizationJsonLd()` if Bitco has profiles. |

## 2. Positioning and claims

| Status | Item | Where | What to confirm |
|---|---|---|---|
| V | "Downhole Drilling Solutions" | hero, footer | Confirm this is the line Bitco wants to lead with. |
| V | "one of the largest drill bit inventories on the West Coast" | hero, footer | Confirm Bitco is comfortable standing behind this in writing. |
| P | "Tell us what you're drilling. We'll help you find the right tool." | hero, home | Proposed brand proposition. Approve, adjust or replace. |
| P | Capability strip — five statements | `src/app/page.tsx` | Deliberately non-numeric. Confirm each is defensible. |
| P | "Fast specialist response" | `src/app/page.tsx` | No response-time commitment is made. Decide whether Bitco wants to commit to one. |

**Not claimed anywhere, deliberately:** inventory counts, square footage, ship
times, same-day shipment, years in business, certifications, ISO or API
credentials, customer names, testimonials, review scores.

## 3. Product taxonomy — **P**

`src/lib/data/families.ts`

For each of the ten families, confirm: does Bitco stock it, in what size range,
in what conditions (new / rerun / rebuilt / retipped / used), and is the
description accurate?

- [ ] Tricone Bits
- [ ] PDC Bits
- [ ] Drag Bits
- [ ] Hammer Bits
- [ ] Reverse Circulation Bits
- [ ] Hole Openers
- [ ] Stabilizers
- [ ] Reamers & Backreamers
- [ ] Custom Tools
- [ ] Drilling Accessories

Also confirm: any family that should be **added**, and any that should be
**removed** because Bitco does not want inbound requests for it.

## 4. Catalog records — **D**

`src/lib/data/products.ts` — 26 illustrative records.

None of these are real. Replace the module with a live `InventoryProvider`
(see `docs/INTEGRATION.md`) or, if a catalog is being hand-authored, replace
every record and confirm:

- [ ] Naming convention for public-facing records
- [ ] Whether internal part numbers should be shown at all
- [ ] Size ranges per record
- [ ] Connection options per record
- [ ] Which condition options are genuinely offered

## 5. Availability language — **D**

`src/lib/data/labels.ts`

Five statuses are used: Available, Limited availability, Specialist
confirmation, Sourcing available, Custom inquiry.

- [ ] Confirm the five buckets match how Bitco actually thinks about stock
- [ ] Confirm the plain-language description of each
- [ ] Decide whether real quantities should ever be shown publicly

## 6. Applications — **P**

`src/lib/data/applications.ts`

- [ ] Water Well
- [ ] Oil & Gas
- [ ] Mining
- [ ] Mineral Exploration
- [ ] Construction & Foundation
- [ ] Horizontal Directional Drilling
- [ ] Geothermal
- [ ] Environmental & Groundwater Monitoring

For each: does Bitco actively serve this market, and is the "what matters",
"common conditions", "information we need" and "typical field problems" content
technically accurate?

## 7. Services — **P**

`src/lib/data/services.ts`. Items with `pendingConfirmation: true` render a
visible "Pending confirmation" badge until approved.

| Confirmed | Offering | In house or coordinated? |
|---|---|---|
| ✅ | Find a replacement (tool sourcing) | |
| ✅ | Identify what you have | |
| ⬜ | Improve fit for the application | |
| ⬜ | Rebuild and repair coordination | |
| ⬜ | Retipping | |
| ⬜ | Custom machining and tooling | |
| ⬜ | Hole opening support | |
| ⬜ | Surplus and used tool evaluation | |

For each approved item, also confirm: turnaround expectations, whether it is
performed in house or coordinated with a partner, and any geographic limits.

## 8. Resource articles — **P**

`src/lib/data/resources.ts` — seven articles written from general industry
practice. Each needs a technical read.

- [ ] How to choose a drill bit by formation
- [ ] Tricone versus PDC
- [ ] Understanding mill tooth and TCI options
- [ ] What bit wear patterns may reveal
- [ ] Information to collect before requesting a quote
- [ ] How hole openers differ from drill bits
- [ ] How to photograph a used bit for identification

## 9. Bitco AI behaviour — **D**

- [ ] Approve the disclaimer wording in `src/lib/site.ts` (`AI_DISCLAIMER`)
- [ ] Approve the five result labels and their explanations
- [ ] Review the question bank in `src/lib/ai/questions.ts` — are these the
      questions a Bitco specialist would actually ask, in this order?
- [ ] Review the scoring rules in `src/lib/ai/rules.ts` — every score adjustment
      carries a written reason that is shown to the buyer
- [ ] Confirm the safety deferral: the assistant refuses to give weight on bit,
      RPM, torque, pressure or compatibility guarantees
- [ ] Decide whether a real model provider replaces the rules engine, and if so
      what grounding constraints apply

## 10. Legal — **P**

- [ ] `src/app/privacy/page.tsx` — replace with Bitco's privacy policy
- [ ] `src/app/terms/page.tsx` — replace with Bitco's terms of use
- [ ] Confirm the AI limitations section in Terms with counsel
- [ ] Cookie/consent banner requirement once analytics are connected

## 11. Imagery

- [ ] All product visuals are original SVG schematics. Supply macro photography
      if Bitco wants photographic product imagery.
- [ ] Confirm the brand mark files in `public/brand/` are the current versions
      and that the light/dark variants are correct.
- [ ] No competitor imagery, wording, structure or trademarks appear anywhere.

## 12. Pre-launch technical

- [ ] `npm run build` clean, `npx tsc --noEmit` clean, `npm run lint` clean
- [ ] `site.url` in `src/lib/site.ts` set to the production domain
- [ ] `site.inboxEmail` repointed from the review inbox to Bitco's own
- [ ] `email` restored to `organizationJsonLd()` and `localBusinessJsonLd()` in
      `src/lib/seo.tsx` once the public address is the one being used
- [ ] Analytics vendor connected in `src/lib/analytics.ts`
- [ ] `LeadProvider` connected to a real destination and tested end to end
- [ ] Open Graph image supplied (none ships with the prototype)
- [ ] Favicon replaced with the Bitco mark
- [ ] Redirects mapped from the existing bitcobits.com URLs
