/**
 * Single source of truth for company facts, navigation and legal language.
 *
 * VERIFICATION NOTE
 * Address, phone and email below are taken from the public Bitco website.
 * Everything marked `PENDING_BITCO` in `src/lib/content-flags.ts` is
 * placeholder content that must be confirmed before production launch.
 *
 * EMAIL ROUTING
 * Two addresses, used for different purposes:
 *
 *   `email`      Bitco's published business address. Used only in structured
 *                data, where the schema describes the business itself.
 *   `inboxEmail` Where every mailto: CTA on the site actually goes. Set to a
 *                project inbox while the prototype is under review, and never
 *                rendered as visible text anywhere on the site.
 *
 * At launch, point `inboxEmail` at whichever Bitco inbox should receive
 * enquiries. Nothing else needs to change.
 */

export const site = {
  name: "Bitco",
  legalName: "Bitco Inc.",
  tagline: "Downhole Drilling Solutions",
  supportingLine:
    "Proudly offering one of the largest drill bit inventories on the West Coast.",
  proposition:
    "Tell us what you're drilling. We'll help you find the right tool.",
  description:
    "Bitco supplies downhole drilling tools from Bakersfield, California — tricone bits, PDC bits, drag bits, hammer bits, hole openers, stabilizers and custom tooling for water well, mining, construction, HDD, geothermal and oil and gas work.",
  url: "https://www.bitcobits.com",
  address: {
    street: "5528 Gusher Court",
    city: "Bakersfield",
    region: "CA",
    regionName: "California",
    postalCode: "93308",
    country: "US",
  },
  phone: "661.834.4348",
  phoneRaw: "+16618344348",
  /** Bitco's published business address — structured data only. */
  email: "Sales@BitcoBits.com",
  /** Destination for every email CTA. Never rendered as visible text. */
  inboxEmail: "Eranhenderson@gmail.com",
  geo: { lat: 35.4372, lng: -119.0187 },
} as const;

/** Subject line prefilled on email CTAs, so enquiries are easy to triage. */
export const EMAIL_SUBJECT = "Bitco enquiry — downhole drilling";

/**
 * Builds a mailto: href for the routing inbox.
 * Always use this rather than composing `mailto:` by hand, so the destination
 * stays in one place.
 */
export function mailtoHref(subject: string = EMAIL_SUBJECT): string {
  return `mailto:${site.inboxEmail}?subject=${encodeURIComponent(subject)}`;
}

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
};

export const primaryNav: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    description: "Browse by bit family, or filter by size and formation.",
    children: [
      {
        label: "All products",
        href: "/products",
        description: "Full catalog with filters",
      },
      {
        label: "Tricone Bits",
        href: "/products/tricone-bits",
        description: "Mill tooth and TCI roller cone",
      },
      {
        label: "PDC Bits",
        href: "/products/pdc-bits",
        description: "Fixed cutter, matrix and steel body",
      },
      {
        label: "Drag Bits",
        href: "/products/drag-bits",
        description: "Step, chevron and carbide-faced",
      },
      {
        label: "Hammer Bits",
        href: "/products/hammer-bits",
        description: "DTH bits and shanks",
      },
      {
        label: "Reverse Circulation Bits",
        href: "/products/reverse-circulation-bits",
        description: "RC face-sampling tools",
      },
      {
        label: "Hole Openers",
        href: "/products/hole-openers",
        description: "Enlarge an existing bore",
      },
      {
        label: "Stabilizers",
        href: "/products/stabilizers",
        description: "Hole control and gauge",
      },
      {
        label: "Reamers & Backreamers",
        href: "/products/reamers-and-backreamers",
        description: "HDD pullback and wall conditioning",
      },
      {
        label: "Drilling Accessories",
        href: "/products/drilling-accessories",
        description: "Subs, adapters, breakout support",
      },
    ],
  },
  {
    label: "Applications",
    href: "/applications",
    description: "Start from the job, not the part number.",
    children: [
      { label: "All applications", href: "/applications" },
      { label: "Water Well", href: "/applications/water-well" },
      { label: "Oil & Gas", href: "/applications/oil-and-gas" },
      { label: "Mining", href: "/applications/mining" },
      {
        label: "Mineral Exploration",
        href: "/applications/mineral-exploration",
      },
      { label: "Construction", href: "/applications/construction" },
      {
        label: "Horizontal Directional Drilling",
        href: "/applications/horizontal-directional-drilling",
      },
      { label: "Geothermal", href: "/applications/geothermal" },
      {
        label: "Environmental & Groundwater",
        href: "/applications/environmental-monitoring",
      },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Custom Tools", href: "/custom-tools" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  Catalog: [
    { label: "All Products", href: "/products" },
    { label: "Tricone Bits", href: "/products/tricone-bits" },
    { label: "PDC Bits", href: "/products/pdc-bits" },
    { label: "Hammer Bits", href: "/products/hammer-bits" },
    { label: "Hole Openers", href: "/products/hole-openers" },
    { label: "Custom Tools", href: "/custom-tools" },
  ],
  Applications: [
    { label: "Water Well", href: "/applications/water-well" },
    { label: "Oil & Gas", href: "/applications/oil-and-gas" },
    { label: "Mining", href: "/applications/mining" },
    {
      label: "Horizontal Directional Drilling",
      href: "/applications/horizontal-directional-drilling",
    },
    { label: "Geothermal", href: "/applications/geothermal" },
    { label: "All applications", href: "/applications" },
  ],
  Company: [
    { label: "About Bitco", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Resources", href: "/resources" },
    { label: "Request a Quote", href: "/quote" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

/** Shown wherever Bitco AI produces a recommendation. Do not soften this. */
export const AI_DISCLAIMER =
  "Recommendations are preliminary and must be confirmed by a Bitco drilling specialist before purchase or field use.";

export const DEMO_DATA_NOTICE =
  "Catalog records shown here are demonstration data for this prototype. Sizes, conditions and availability must be confirmed by Bitco.";
