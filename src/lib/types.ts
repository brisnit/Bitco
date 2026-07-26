/**
 * Domain model for the Bitco discovery platform.
 * These types are the contract between the UI, the AI engine and the
 * pluggable providers in `src/lib/providers`.
 */

/* ------------------------------------------------------------------ */
/* Taxonomy                                                            */
/* ------------------------------------------------------------------ */

export type FamilySlug =
  | "tricone-bits"
  | "pdc-bits"
  | "drag-bits"
  | "hammer-bits"
  | "reverse-circulation-bits"
  | "hole-openers"
  | "stabilizers"
  | "reamers-and-backreamers"
  | "custom-tools"
  | "drilling-accessories";

export type ApplicationSlug =
  | "oil-and-gas"
  | "water-well"
  | "mining"
  | "mineral-exploration"
  | "construction"
  | "horizontal-directional-drilling"
  | "geothermal"
  | "environmental-monitoring";

export type FormationClass =
  | "soft"
  | "medium"
  | "hard"
  | "very-hard"
  | "abrasive"
  | "unconsolidated"
  | "interbedded";

export type CuttingStructure =
  | "mill-tooth"
  | "tci"
  | "pdc-cutter"
  | "carbide-insert"
  | "hardfaced-blade"
  | "button"
  | "diamond-impregnated";

export type BearingType =
  | "sealed-journal"
  | "sealed-roller"
  | "open-roller"
  | "air-cooled"
  | "not-applicable";

export type Condition = "new" | "rerun" | "rebuilt" | "retipped" | "used";

/**
 * Availability is deliberately coarse. The prototype never claims a
 * verified stock count — only an inventory provider can do that.
 */
export type AvailabilityStatus =
  | "available"
  | "limited"
  | "specialist-confirmation"
  | "sourcing-available"
  | "custom-inquiry";

export type CirculationMethod =
  | "mud"
  | "air"
  | "air-mist"
  | "foam"
  | "reverse-circulation"
  | "flooded-reverse"
  | "unknown";

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */

export interface ProductFamily {
  slug: FamilySlug;
  name: string;
  shortName: string;
  summary: string;
  longDescription: string;
  typicalApplications: ApplicationSlug[];
  keySpecFields: string[];
  strengths: string[];
  watchOuts: string[];
  /** Diameter window we would normally expect to see quoted, in inches. */
  typicalDiameterRange: [number, number];
  formationFit: FormationClass[];
  art: FamilyArtKey;
}

export type FamilyArtKey =
  | "tricone"
  | "pdc"
  | "drag"
  | "hammer"
  | "rc"
  | "hole-opener"
  | "stabilizer"
  | "reamer"
  | "custom"
  | "accessory";

export interface DiameterRange {
  min: number;
  max: number;
  /** Human label, e.g. `3-7/8" – 26"`. */
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  family: FamilySlug;
  shortDescription: string;
  useCase: string;
  applications: ApplicationSlug[];
  diameter: DiameterRange;
  formation: FormationClass[];
  cuttingStructure: CuttingStructure[];
  bearing: BearingType;
  connection: string[];
  condition: Condition[];
  availability: AvailabilityStatus;
  /** Additional specification rows rendered on the detail page. */
  specs: { label: string; value: string }[];
  tags: string[];
  related: string[];
  /** Services that commonly pair with this product family. */
  compatibleServices: string[];
  disclaimer: string;
  art: FamilyArtKey;
  /** Deterministic art seed so figures differ between records. */
  artSeed: number;
}

export interface ApplicationProfile {
  slug: ApplicationSlug;
  name: string;
  shortName: string;
  summary: string;
  whatMatters: { title: string; body: string }[];
  commonConditions: string[];
  relevantFamilies: FamilySlug[];
  infoWeNeed: string[];
  fieldProblems: { problem: string; discuss: string }[];
  relatedTools: string[];
  searchTerms: string[];
}

export interface ServiceOffering {
  slug: string;
  name: string;
  outcome: string;
  summary: string;
  whatHappens: string[];
  bringUs: string[];
  /** True when the offering still needs client sign-off before launch. */
  pendingConfirmation: boolean;
  icon: string;
}

export interface ResourceArticle {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  readMinutes: number;
  category: "Selection" | "Diagnostics" | "Procurement" | "Field Practice";
  updated: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
  related: string[];
}

/* ------------------------------------------------------------------ */
/* AI conversation                                                     */
/* ------------------------------------------------------------------ */

export type ConversationMode =
  | "find-a-bit"
  | "replace-a-tool"
  | "diagnose"
  | "custom-solution"
  | "upload";

export type SlotKey =
  | "application"
  | "industry"
  | "diameter"
  | "formation"
  | "hardness"
  | "rig"
  | "connection"
  | "circulation"
  | "depth"
  | "condition"
  | "timeline"
  | "location"
  | "partNumber"
  | "problem"
  | "quantity";

export interface JobProfile {
  mode: ConversationMode;
  application?: ApplicationSlug;
  industryLabel?: string;
  diameterInches?: number;
  diameterLabel?: string;
  formation?: string;
  formationClass?: FormationClass[];
  hardness?: "soft" | "medium" | "hard" | "very-hard" | "mixed";
  abrasive?: boolean;
  rig?: string;
  connection?: string;
  circulation?: CirculationMethod;
  depthFeet?: number;
  currentTool?: string;
  partNumber?: string;
  problem?: string;
  conditionPreference?: Condition[] | "open";
  quantity?: number;
  timeline?: string;
  location?: string;
  attachments?: AttachmentRecord[];
  /** Raw user utterances, oldest first. */
  freeText: string[];
  /** Detected problem categories, e.g. `gauge-wear`. */
  problems: string[];
  /** Internal markers set by the extractor, e.g. `enlarge-existing-bore`. */
  flags: string[];
}

export interface AttachmentRecord {
  id: string;
  name: string;
  sizeLabel: string;
  kind: "photo" | "document";
  receivedAt: string;
}

export type MatchLabel =
  | "potential-match"
  | "likely-fit"
  | "specialist-review"
  | "inventory-confirmation"
  | "custom-solution";

export interface Recommendation {
  id: string;
  family: FamilySlug;
  familyName: string;
  label: MatchLabel;
  headline: string;
  whyItMayFit: string[];
  assumptions: string[];
  missingInformation: SlotKey[];
  suggestedSpecs: { label: string; value: string }[];
  availability: AvailabilityStatus;
  availabilityNote: string;
  exampleProductIds: string[];
  score: number;
}

export type MessageRole = "user" | "assistant" | "system";

export interface ConversationMessage {
  id: string;
  role: MessageRole;
  /** Plain text body. */
  text: string;
  /** Optional structured payloads rendered as cards. */
  question?: AssistantQuestion;
  recommendations?: Recommendation[];
  profileSnapshot?: JobProfile;
  attachment?: AttachmentRecord;
  createdAt: string;
}

export interface AssistantQuestion {
  slot: SlotKey;
  prompt: string;
  helper?: string;
  /** Chip-style answers; free text is always accepted too. */
  options?: { label: string; value: string }[];
  allowFreeText: boolean;
  inputHint?: string;
}

export interface AssistantTurn {
  messages: ConversationMessage[];
  profile: JobProfile;
  /** Which slots the engine still wants before it will firm up a match. */
  outstanding: SlotKey[];
  stage: "intake" | "clarifying" | "recommending" | "ready";
  readyForRequest: boolean;
}

/* ------------------------------------------------------------------ */
/* Leads                                                               */
/* ------------------------------------------------------------------ */

export interface LeadContact {
  name: string;
  company: string;
  email: string;
  phone: string;
  preferredContact: "phone" | "email" | "text";
}

export interface LeadRequest {
  contact: LeadContact;
  industry: string;
  application: string;
  productType: string;
  size: string;
  formation: string;
  connection: string;
  quantity: string;
  neededBy: string;
  deliveryLocation: string;
  currentPartNumber: string;
  description: string;
  urgent: boolean;
  attachments: AttachmentRecord[];
  /** Populated when the request originated in a Bitco AI conversation. */
  jobProfile?: JobProfile;
  transcript?: ConversationMessage[];
  recommendations?: Recommendation[];
  source: "quote-form" | "ai-conversation" | "product-page" | "urgent-bar";
}

export interface LeadResult {
  ok: boolean;
  reference: string;
  receivedAt: string;
  message: string;
  /** Route the request took inside the mock CRM. */
  routedTo: "specialist-queue" | "urgent-desk";
}

/* ------------------------------------------------------------------ */
/* Inventory query                                                     */
/* ------------------------------------------------------------------ */

export interface InventoryQuery {
  q?: string;
  families?: FamilySlug[];
  applications?: ApplicationSlug[];
  formation?: FormationClass[];
  cuttingStructure?: CuttingStructure[];
  bearing?: BearingType[];
  condition?: Condition[];
  connection?: string[];
  availability?: AvailabilityStatus[];
  diameterMin?: number;
  diameterMax?: number;
  sort?: "relevance" | "diameter-asc" | "diameter-desc" | "name";
}

export interface InventoryResult {
  items: Product[];
  total: number;
  /** False for the mock provider — the UI uses this to phrase availability. */
  verifiedStock: boolean;
  notice: string;
}
