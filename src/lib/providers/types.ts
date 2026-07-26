import type {
  ApplicationProfile,
  AssistantTurn,
  ConversationMessage,
  ConversationMode,
  InventoryQuery,
  InventoryResult,
  JobProfile,
  LeadRequest,
  LeadResult,
  Product,
  ProductFamily,
  ResourceArticle,
  ServiceOffering,
} from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Inventory                                                           */
/* ------------------------------------------------------------------ */

/**
 * Backing store for catalog and stock information.
 *
 * `capabilities.verifiedStock` is the switch the UI reads before it is
 * allowed to state availability as fact. The mock provider returns false,
 * so the interface never claims a confirmed stock position.
 */
export interface InventoryProvider {
  readonly id: string;
  readonly capabilities: {
    /** True only when the source reflects real, current stock. */
    verifiedStock: boolean;
    /** True when the source can return quantities per location. */
    quantities: boolean;
    /** True when the source can return pricing. */
    pricing: boolean;
  };
  search(query: InventoryQuery): Promise<InventoryResult>;
  getById(id: string): Promise<Product | null>;
  getBySlug(slug: string): Promise<Product | null>;
  listAll(): Promise<Product[]>;
  listByFamily(family: string): Promise<Product[]>;
  getRelated(id: string): Promise<Product[]>;
}

/* ------------------------------------------------------------------ */
/* Leads                                                               */
/* ------------------------------------------------------------------ */

/** Destination for quote requests, urgent requests and specialist contacts. */
export interface LeadProvider {
  readonly id: string;
  submit(request: LeadRequest): Promise<LeadResult>;
  /** Session-scoped draft persistence so field users do not lose input. */
  saveDraft(key: string, value: unknown): void;
  loadDraft<T>(key: string): T | null;
  clearDraft(key: string): void;
}

/* ------------------------------------------------------------------ */
/* Conversation                                                        */
/* ------------------------------------------------------------------ */

/**
 * The Bitco AI backend. The mock implementation is a deterministic rules
 * engine; a hosted model provider can be dropped in behind the same shape.
 */
export interface ConversationProvider {
  readonly id: string;
  readonly capabilities: {
    /** True when a real model is answering rather than a rules engine. */
    generativeModel: boolean;
    /** True when uploaded images are actually analysed. */
    visionAnalysis: boolean;
    /** True when the provider can read live stock while answering. */
    liveInventory: boolean;
  };
  start(mode: ConversationMode, seedText?: string): Promise<AssistantTurn>;
  send(
    history: ConversationMessage[],
    profile: JobProfile,
    input: string,
  ): Promise<AssistantTurn>;
  /** Records a simulated attachment without claiming analysis of it. */
  attach(
    history: ConversationMessage[],
    profile: JobProfile,
    file: { name: string; size: number; type: string },
  ): Promise<AssistantTurn>;
}

/* ------------------------------------------------------------------ */
/* Knowledge                                                           */
/* ------------------------------------------------------------------ */

/** Editorial content: taxonomy, applications, services and articles. */
export interface KnowledgeProvider {
  readonly id: string;
  listFamilies(): Promise<ProductFamily[]>;
  getFamily(slug: string): Promise<ProductFamily | null>;
  listApplications(): Promise<ApplicationProfile[]>;
  getApplication(slug: string): Promise<ApplicationProfile | null>;
  listServices(): Promise<ServiceOffering[]>;
  getService(slug: string): Promise<ServiceOffering | null>;
  listResources(): Promise<ResourceArticle[]>;
  getResource(slug: string): Promise<ResourceArticle | null>;
}
