# Integration Notes

How to replace each mock with a real system. All four providers are wired in one
place — `src/lib/providers/index.ts` — and nothing else in the application
imports a mock module directly.

Suggested order of work: **Leads → Inventory → Knowledge → Analytics → LLM →
Auth**. Leads first, because a site that captures qualified requests is already
earning its keep before anything else is connected.

---

## 1. Real inventory database

**Interface:** `InventoryProvider` in `src/lib/providers/types.ts`
**Mock:** `src/lib/providers/mock-inventory.ts`

```ts
interface InventoryProvider {
  readonly id: string;
  readonly capabilities: {
    verifiedStock: boolean;   // gates every availability statement in the UI
    quantities: boolean;
    pricing: boolean;
  };
  search(query: InventoryQuery): Promise<InventoryResult>;
  getById(id: string): Promise<Product | null>;
  getBySlug(slug: string): Promise<Product | null>;
  listAll(): Promise<Product[]>;
  listByFamily(family: string): Promise<Product[]>;
  getRelated(id: string): Promise<Product[]>;
}
```

**The one flag that matters.** `capabilities.verifiedStock` is the switch that
allows the UI and the AI engine to state availability as fact. While it is
`false`, every availability line is phrased as requiring confirmation. Do not
set it true until the source genuinely reflects current stock.

**Implementation notes**

- Move filtering server-side. The `ProductExplorer` component currently filters
  26 records in the browser; the `InventoryQuery` shape is already designed for
  a server query. Change `/products` to pass `searchParams` through to
  `inventoryProvider.search()` and make the component controlled by URL state.
- Keep `generateStaticParams` for family pages; switch product detail pages to
  ISR (`revalidate`) or dynamic rendering depending on how often stock moves.
- Use `cacheTag` / `revalidateTag` (Next 16) so an ERP webhook can invalidate a
  single product rather than the whole catalog.
- If the source returns pricing, add an `offers` block to `productJsonLd()` in
  `src/lib/seo.tsx` — it is deliberately omitted today.

**Likely sources:** an ERP export (Epicor, NetSuite, Fishbowl), a spreadsheet
sync as a first step, or a small internal API in front of whatever Bitco already
uses to track inventory.

---

## 2. CRM

**Interface:** `LeadProvider`
**Mock:** `src/lib/providers/mock-leads.ts`

```ts
submit(request: LeadRequest): Promise<LeadResult>;
```

`LeadRequest` (see `src/lib/types.ts`) already carries everything a specialist
needs: contact and preferred contact method, industry, application, product
type, size, formation, connection, quantity, needed-by date, delivery location,
current part number, free-text description, urgency flag, attachments, the
structured `JobProfile`, the AI recommendations, and the full conversation
transcript.

**Implementation**

1. Add a route handler at `src/app/api/leads/route.ts` (or a Server Action) so
   credentials stay server-side.
2. Implement `submit()` to POST to it, then map the response into `LeadResult`.
3. Honour `request.urgent` — the mock already routes to `urgent-desk` versus
   `specialist-queue`. Whatever the CRM equivalent is (owner assignment, SLA,
   pager), wire it there.
4. Preserve the reference number in the confirmation screen; buyers quote it
   back on the phone.

**Recommended field mapping**

| LeadRequest | CRM |
|---|---|
| `contact.*` | Contact record |
| `industry`, `application` | Lead source / segment |
| `productType`, `size`, `formation`, `connection`, `quantity` | Opportunity line item |
| `neededBy`, `deliveryLocation` | Fulfilment fields |
| `urgent` | Priority + routing rule |
| `jobProfile` | Structured JSON on the opportunity |
| `transcript` | Note or attachment — this is the highest-value context a specialist gets |
| `source` | `quote-form` \| `ai-conversation` \| `product-page` \| `urgent-bar` |

**Anti-spam.** The prototype has none. Add a honeypot field plus rate limiting
or a privacy-respecting CAPTCHA at the route handler before launch.

---

## 3. Email notifications

Not implemented — the mock transmits nothing.

**Recommended shape**

- Trigger from the same route handler that writes to the CRM, so a CRM outage
  does not silently drop a notification.
- Two templates: **internal** (full request, transcript attached, subject line
  carrying urgency, hole size and application) and **buyer acknowledgement**
  (reference number, what was submitted, what happens next, phone number).
- Route urgent requests to a distribution list or an on-call address, not a
  shared inbox that nobody watches after 5pm.
- Providers that fit: Resend, Postmark, SendGrid, or SES.
- Set SPF, DKIM and DMARC on the sending domain before launch.

```ts
// src/app/api/leads/route.ts
export async function POST(request: Request) {
  const lead = (await request.json()) as LeadRequest;
  const record = await crm.createLead(lead);
  await Promise.allSettled([
    email.sendInternal(lead, record.reference),
    lead.contact.email ? email.sendAcknowledgement(lead, record.reference) : null,
  ]);
  return Response.json({ ok: true, reference: record.reference });
}
```

---

## 4. File storage

Attachments are currently recorded as metadata only — name, size, kind — and
never leave the browser. `AttachmentRecord` in `src/lib/types.ts` is the shape
that travels with a request.

**Implementation**

1. Presigned direct upload (S3, R2, Vercel Blob) so files never pass through the
   application server.
2. Store the returned key on `AttachmentRecord` and include it in `LeadRequest`.
3. Constrain server-side: file type allowlist, size cap, and a virus scan on the
   bucket.
4. Photos from a phone camera are frequently 5–12 MB — resize client-side before
   upload or the field experience on a weak signal will be poor.
5. Keep the honest UI copy. If computer vision is ever added, the "document
   received, not analysed" wording in
   `src/lib/ai/engine.ts` and `src/components/quote/quote-form.tsx` must change
   in step with what the system actually does.

---

## 5. Analytics

**File:** `src/lib/analytics.ts`

Every tracked interaction already routes through `track()`. Implement
`sendToVendor()` and nothing else changes:

```ts
function sendToVendor(event: AnalyticsEvent, payload: AnalyticsPayload) {
  window.gtag?.("event", event, payload);        // GA4
  // or: posthog.capture(event, payload)
  // or: analytics.track(event, payload)
}
```

**Funnel worth watching**

```
ai_conversation_started
  → ai_question_answered
  → ai_recommendation_viewed
  → ai_request_prepared
  → quote_submitted
```

Compare that against the direct path (`quote_started` with
`source: "direct"` → `quote_submitted`) to measure what Bitco AI is actually
worth.

Also watch `phone_clicked` and `urgent_request_selected` — on a site serving
field users, a phone call is a conversion, not a leak.

Add a consent banner before enabling any vendor that sets cookies.

---

## 6. LLM or agent provider

**Interface:** `ConversationProvider`
**Mock:** `src/lib/providers/mock-conversation.ts` (wraps the rules engine)

```ts
interface ConversationProvider {
  readonly capabilities: {
    generativeModel: boolean;
    visionAnalysis: boolean;
    liveInventory: boolean;
  };
  start(mode, seedText?): Promise<AssistantTurn>;
  send(history, profile, input): Promise<AssistantTurn>;
  attach(history, profile, file): Promise<AssistantTurn>;
}
```

**Keep the rules engine.** When a model is connected, `src/lib/ai/rules.ts`
should become the grounding and validation layer rather than being deleted:

1. The model extracts entities from free text (replacing `extract.ts`, which
   becomes the fallback when the model is unavailable).
2. `rules.ts` scores families and produces candidates — deterministic, testable,
   and auditable.
3. The model writes the natural-language framing around those candidates.
4. `buildRecommendations()` output is what renders. The model never invents a
   product, a specification or an availability status.

**Hard constraints to carry into the system prompt**

- Never state availability unless `InventoryProvider.capabilities.verifiedStock`
  is true and the provider returned a result for that exact size and condition.
- Never give operating parameters — weight on bit, RPM, torque, pressure, air
  volume. Defer to a specialist. (`UNSAFE_PATTERNS` in `engine.ts` is the
  current implementation of this rule.)
- Never guarantee compatibility or fitness for purpose.
- Always surface assumptions and missing information.
- Always append the specialist-confirmation disclaimer.

**Vision.** If image analysis is added, set `capabilities.visionAnalysis: true`
and update the attachment copy. Identification should still be labelled as
preliminary and confirmed by a person.

**Cost and latency.** The current UI shows a "Working through it" state and
handles 400–500ms responses. Streaming would require extending `AssistantTurn`
to yield partial messages; the message list rendering is already incremental.

---

## 7. Authentication and a future customer portal

Nothing is implemented. The groundwork that exists:

- All data access already goes through provider interfaces, so a per-customer
  inventory view is a provider swap rather than a rewrite.
- `LeadRequest` carries enough structure to become an order record.
- The `JobProfile` type is a natural basis for a saved-job feature.

**Suggested shape**

1. **Auth**: Auth.js (NextAuth) or Clerk, email + magic link. Drilling
   contractors are not going to maintain passwords.
2. **Route group**: `src/app/(portal)/` with a layout that enforces the session,
   keeping public routes statically rendered.
3. **Portal capabilities**, roughly in order of value:
   - Request history with status and the original conversation attached
   - Reorder from a previous request
   - Saved job profiles per rig or per site
   - Documents — quotes, packing lists, spec sheets
   - Multiple users per company, with a purchasing role that can approve
4. **Provider additions**: extend `InventoryProvider` with customer-specific
   pricing and `LeadProvider` with `listByCustomer()`.
5. **Security**: never expose customer-specific inventory or pricing through a
   statically rendered route. Keep portal routes dynamic and session-gated.

---

## 8. Deployment checklist

- [ ] Set `site.url` in `src/lib/site.ts` to the production domain
- [ ] Configure `images.remotePatterns` in `next.config.ts` if product photos
      come from a CDN
- [ ] `npm run build` clean, `npx tsc --noEmit` clean, `npm run lint` clean
- [ ] Add a Content-Security-Policy (see the Next.js CSP guide) once vendor
      scripts are known
- [ ] Supply an Open Graph image — none ships with the prototype
- [ ] Replace the favicon with the Bitco mark
- [ ] Map redirects from the existing bitcobits.com URLs
- [ ] Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools
- [ ] Verify the Google Business Profile matches the `LocalBusiness` structured
      data exactly — name, address and phone must agree character for character
