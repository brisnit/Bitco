import { mockConversationProvider } from "./mock-conversation";
import { mockInventoryProvider } from "./mock-inventory";
import { mockKnowledgeProvider } from "./mock-knowledge";
import { mockLeadProvider } from "./mock-leads";
import type {
  ConversationProvider,
  InventoryProvider,
  KnowledgeProvider,
  LeadProvider,
} from "./types";

/**
 * PROVIDER WIRING
 *
 * Single place to swap mock implementations for real ones. Nothing else in
 * the application imports a mock module directly.
 *
 *   inventory     → ERP / inventory API
 *   leads         → CRM + transactional email
 *   conversation  → LLM or agent provider (rules engine stays as grounding)
 *   knowledge     → CMS
 *
 * See docs/INTEGRATION.md for the contract each one has to satisfy.
 */

export const inventoryProvider: InventoryProvider = mockInventoryProvider;
export const leadProvider: LeadProvider = mockLeadProvider;
export const conversationProvider: ConversationProvider =
  mockConversationProvider;
export const knowledgeProvider: KnowledgeProvider = mockKnowledgeProvider;

/** True when every provider is still a prototype stub. */
export const usingMockProviders =
  inventoryProvider.id.startsWith("mock") &&
  leadProvider.id.startsWith("mock") &&
  conversationProvider.id.startsWith("mock") &&
  knowledgeProvider.id.startsWith("mock");

export type {
  ConversationProvider,
  InventoryProvider,
  KnowledgeProvider,
  LeadProvider,
} from "./types";
