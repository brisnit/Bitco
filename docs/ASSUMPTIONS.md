# Assumptions Requiring Bitco Approval

Everything below was decided in order to build a complete, coherent prototype
without inventing facts about Bitco. Each entry states what was assumed, why,
and what happens if Bitco disagrees.

---

## Business and positioning

**1. Bitco sells to eight markets.**
Water well, oil and gas, mining, mineral exploration, construction, HDD,
geothermal, environmental. Drawn from what the industry generally covers.
*If wrong:* remove entries from `src/lib/data/applications.ts`; navigation,
sitemap, filters and the AI extractor all read from that module.

**2. Bitco carries ten product families.**
Tricone, PDC, drag, hammer, RC, hole openers, stabilizers, reamers, custom
tools, accessories. *If wrong:* edit `src/lib/data/families.ts`. Product
records reference families by slug and will need updating in step.

**3. Bitco offers services beyond selling bits.**
Identification, application review, rebuild coordination, retipping, custom
machining, hole-opening support and surplus evaluation. Six of the eight are
flagged `pendingConfirmation` and render a visible badge until approved.
*If wrong:* delete the entry, or set the flag false once confirmed.

**4. Availability is expressed in five buckets, never as a quantity.**
Assumed because a public site that shows a stock number it cannot guarantee
creates more problems than it solves. *If Bitco wants real quantities:* the
`InventoryProvider` interface already carries a `quantities` capability flag.

**5. No response-time commitment is made.**
"Fast specialist response" is claimed; no number of hours is. *If Bitco wants
to commit to one,* it belongs in the capability strip and the quote
confirmation copy.

---

## Bitco AI

**6. A deterministic rules engine is the right prototype.**
Assumed because it is inspectable, costs nothing to run, cannot invent a
specification, and demonstrates the interaction faithfully. A model provider can
replace it behind `ConversationProvider` without touching the UI.

**7. The assistant never confirms fit, compatibility or stock.**
Assumed as a hard product rule, not a limitation to be removed later. Every
recommendation carries the specialist-confirmation disclaimer, and the engine
refuses to state operating parameters or give guarantees.
*If Bitco disagrees:* this is worth a conversation about liability before
anything changes.

**8. Three core questions gate a firm recommendation.**
Per mode, the engine requires: application, diameter and formation (find a bit);
diameter and application (replacement); problem, formation and diameter
(diagnosis). Below that threshold it produces "potential match" or routes to a
specialist. *Adjust in* `src/lib/ai/questions.ts` (`coreSlots`).

**9. Mode escalation is automatic and announced.**
Describing lost teeth switches the conversation to diagnosis; giving a part
number switches it to replacement. The assistant says so out loud rather than
switching silently.

**10. Scoring weights are a first draft.**
Every weight in `src/lib/ai/rules.ts` reflects general industry practice, not
Bitco's own selection judgement. A specialist should read through the rules and
adjust — the reasons attached to each rule are the exact text shown to buyers.

**11. Uploads are recorded, never analysed.**
The prototype shows a "document received" state and says plainly that the image
is not being analysed. *If computer vision is added later,* the honest state is
easier to relax than to retrofit.

---

## Product data

**12. The 26 catalog records are illustrative.**
Names, IDs, specifications, size ranges and availability are all invented from
generic industry terminology. No manufacturer names, series names, trademarks or
proprietary designations appear. *These must be replaced before launch.*

**13. Record IDs follow a `BTC-XX-####` convention.**
Assumed for demonstration. Bitco may not want internal part numbers public at
all — the product card and detail page both surface the ID.

**14. Connections are described generically.**
API Reg, IF, and DTH shank series references are used as categories rather than
as specific manufacturer callouts. Confirm the connection vocabulary Bitco's
customers actually use.

---

## Design and content

**15. Original SVG schematics stand in for product photography.**
Assumed because shipping stock photography of drill bits would risk licensing
problems and would not look like Bitco's actual inventory. The component API
(`kind` + `seed`) is designed so real macro photography can replace it without
restructuring.

**16. Ink-on-orange for filled buttons.**
White on `#FF6100` measures 3.0:1, which fails WCAG AA for button labels. Rather
than darken the brand orange, button labels use near-black (6.4:1). Orange text
on light surfaces uses `#B84600`.
*If Bitco prefers white-on-orange,* the alternative is darkening the fill to
roughly `#CC4D00`, which changes the brand colour.

**17. Business hours are omitted rather than guessed.**
They are absent from the contact page and from `LocalBusiness` structured data.

**18. `Product` structured data ships without `offers`.**
There is no verified price or stock, and declaring one would be a
misrepresentation to search engines.

**19. Resource articles are conservative by design.**
They describe what a pattern "may" indicate and repeatedly defer to specialist
review. No engineering guarantees are made anywhere.

**20. Legal pages are placeholders.**
Privacy and Terms are written honestly about what the prototype does, and both
carry a visible notice that they require counsel review.

---

## Technical

**21. Session-scoped drafts, not accounts.**
Conversation and quote drafts persist in `sessionStorage` so a field user does
not lose input. Nothing is stored server-side and nothing persists across
browser sessions. A future customer portal would change this.

**22. Client-side filtering of the catalog.**
Reasonable for 26 records; a real inventory feed should move filtering into
`InventoryProvider.search()`. The query shape (`InventoryQuery`) is already
defined for a server-side implementation.

**23. No consent banner.**
None is needed while nothing is transmitted. One will be required once analytics
are connected.

**24. Email CTAs route to a review inbox, and no address is displayed.**
Every `mailto:` on the site points at `site.inboxEmail` and renders an action
label ("Email a specialist") rather than the address, so the visible text and
the link never contradict each other. Bitco's published address
(`site.email`) is retained in config but is not currently used anywhere.

*Worth knowing:* a `mailto:` href still contains the address in the page HTML
source, so it is readable by anyone viewing source and harvestable by
scrapers. Hiding it from the rendered text does not hide it from bots. If the
address must stay genuinely private, route enquiries through the quote form
(`LeadProvider`) instead of `mailto:` and drop the email CTAs entirely.

**25. `site.url` points at `https://www.bitcobits.com`.**
Used for canonicals, sitemap and structured data. Update if the launch domain
differs.
