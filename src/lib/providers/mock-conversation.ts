import { attachFile, respond, startConversation } from "@/lib/ai/engine";
import type { ConversationProvider } from "./types";

/**
 * MOCK CONVERSATION PROVIDER
 *
 * Wraps the deterministic rules engine in `src/lib/ai/engine.ts`.
 * Capabilities are all false, which is what keeps the UI honest about what
 * the assistant is and is not doing.
 *
 * To connect a real model: implement this interface against your provider,
 * keep `src/lib/ai/rules.ts` as the grounding layer, and set the capability
 * flags to match what the deployment can actually verify.
 */
export const mockConversationProvider: ConversationProvider = {
  id: "mock-rules-engine",
  capabilities: {
    generativeModel: false,
    visionAnalysis: false,
    liveInventory: false,
  },

  async start(mode, seedText) {
    // Small delay so the thinking state is visible; keeps the UI honest
    // about the fact that a response is being produced.
    await new Promise((r) => setTimeout(r, 320));
    return startConversation(mode, seedText);
  },

  async send(history, profile, input) {
    await new Promise((r) => setTimeout(r, 420));
    return respond(history, profile, input);
  },

  async attach(history, profile, file) {
    await new Promise((r) => setTimeout(r, 500));
    return attachFile(history, profile, file);
  },
};
