/**
 * CONTENT VERIFICATION REGISTER
 *
 * Every claim on this site is classified here. `VERIFIED` items come from
 * Bitco's existing public information. `PENDING_BITCO` items are prototype
 * content that must be confirmed, corrected or removed before launch.
 *
 * This module is the machine-readable companion to
 * `docs/CONTENT-VERIFICATION.md`. Keep the two in step.
 */

export type FlagStatus = "VERIFIED" | "PENDING_BITCO" | "DEMO_DATA";

export interface ContentFlag {
  id: string;
  status: FlagStatus;
  what: string;
  where: string;
  note: string;
}

export const contentFlags: ContentFlag[] = [
  /* --- Verified against Bitco's public information -------------------- */
  {
    id: "company-name",
    status: "VERIFIED",
    what: "Bitco Inc. legal name",
    where: "src/lib/site.ts",
    note: "Used in footer, structured data and legal pages.",
  },
  {
    id: "address",
    status: "VERIFIED",
    what: "5528 Gusher Court, Bakersfield, CA 93308",
    where: "src/lib/site.ts",
    note: "Confirm suite/receiving details and whether it is a will-call location.",
  },
  {
    id: "phone",
    status: "VERIFIED",
    what: "661.834.4348",
    where: "src/lib/site.ts",
    note: "Confirm whether this rings a person after hours.",
  },
  {
    id: "email",
    status: "VERIFIED",
    what: "Sales@BitcoBits.com",
    where: "src/lib/site.ts",
    note: "Confirm the inbox that should receive quote requests.",
  },
  {
    id: "positioning",
    status: "VERIFIED",
    what: "Downhole Drilling Solutions / largest drill bit inventories on the West Coast",
    where: "src/lib/site.ts",
    note: "Taken from Bitco's existing site. Confirm the wording Bitco wants to stand behind.",
  },

  /* --- Prototype content requiring approval ---------------------------- */
  {
    id: "product-taxonomy",
    status: "PENDING_BITCO",
    what: "Ten product families and their descriptions",
    where: "src/lib/data/families.ts",
    note: "Confirm which families Bitco actually stocks, in which size ranges, and whether any should be removed or added.",
  },
  {
    id: "applications",
    status: "PENDING_BITCO",
    what: "Eight market/application pages",
    where: "src/lib/data/applications.ts",
    note: "Confirm which markets Bitco actively serves and which it would rather not advertise.",
  },
  {
    id: "services",
    status: "PENDING_BITCO",
    what: "Service offerings flagged pendingConfirmation",
    where: "src/lib/data/services.ts",
    note: "Application review, rebuild, retipping, custom machining, hole-opening support and surplus evaluation are all unconfirmed. Set pendingConfirmation to false once approved.",
  },
  {
    id: "capability-strip",
    status: "PENDING_BITCO",
    what: "Home page capability statements",
    where: "src/app/page.tsx",
    note: "Deliberately non-numeric. No inventory counts, ship times, certifications or years in business are claimed anywhere on the site.",
  },
  {
    id: "resources",
    status: "PENDING_BITCO",
    what: "Seven educational articles",
    where: "src/lib/data/resources.ts",
    note: "Written from general industry practice. Requires technical review before publication.",
  },
  {
    id: "hours",
    status: "PENDING_BITCO",
    what: "Business hours and after-hours handling",
    where: "src/app/contact/page.tsx, src/lib/seo.tsx",
    note: "Intentionally omitted from LocalBusiness structured data rather than guessed.",
  },
  {
    id: "legal",
    status: "PENDING_BITCO",
    what: "Privacy policy and terms of use",
    where: "src/app/privacy, src/app/terms",
    note: "Placeholder language. Requires counsel review.",
  },

  /* --- Demonstration data ---------------------------------------------- */
  {
    id: "catalog",
    status: "DEMO_DATA",
    what: "26 product records with specifications and availability",
    where: "src/lib/data/products.ts",
    note: "Illustrative only. Replace with a real InventoryProvider before launch.",
  },
  {
    id: "availability",
    status: "DEMO_DATA",
    what: "Availability statuses on every product and recommendation",
    where: "src/lib/data/products.ts, src/lib/ai/rules.ts",
    note: "Never presented as a confirmed stock position. InventoryProvider.capabilities.verifiedStock gates the wording.",
  },
  {
    id: "ai-recommendations",
    status: "DEMO_DATA",
    what: "Bitco AI candidate families and suggested specifications",
    where: "src/lib/ai/*",
    note: "Deterministic rules engine, not a model. Every output carries the specialist-confirmation disclaimer.",
  },
  {
    id: "lead-submission",
    status: "DEMO_DATA",
    what: "Quote request submission and reference numbers",
    where: "src/lib/providers/mock-leads.ts",
    note: "Nothing is transmitted. No email is sent and no CRM record is created.",
  },
];

export const pendingCount = contentFlags.filter(
  (f) => f.status === "PENDING_BITCO",
).length;
