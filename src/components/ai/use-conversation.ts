"use client";

import * as React from "react";
import { emptyProfile, userMessage } from "@/lib/ai/engine";
import { track } from "@/lib/analytics";
import { conversationProvider, leadProvider } from "@/lib/providers";
import type {
  ConversationMessage,
  ConversationMode,
  JobProfile,
  SlotKey,
} from "@/lib/types";

const DRAFT_KEY = "ai-conversation";

export interface ConversationState {
  mode: ConversationMode;
  messages: ConversationMessage[];
  profile: JobProfile;
  outstanding: SlotKey[];
  status: "idle" | "starting" | "thinking";
  started: boolean;
  readyForRequest: boolean;
  /** Text of the most recent assistant message, for the live region. */
  announcement: string;
}

interface Draft {
  mode: ConversationMode;
  messages: ConversationMessage[];
  profile: JobProfile;
  outstanding: SlotKey[];
  readyForRequest: boolean;
}

export function useConversation(initialMode: ConversationMode = "find-a-bit") {
  const [state, setState] = React.useState<ConversationState>({
    mode: initialMode,
    messages: [],
    profile: emptyProfile(initialMode),
    outstanding: [],
    status: "idle",
    started: false,
    readyForRequest: false,
    announcement: "",
  });

  const busy = state.status !== "idle";

  // Mirror of state, so async handlers read the current history without
  // depending on when React flushes an updater.
  const stateRef = React.useRef(state);
  React.useEffect(() => {
    stateRef.current = state;
  }, [state]);

  /** Restores an in-progress conversation after an accidental navigation. */
  const restore = React.useCallback(() => {
    const draft = leadProvider.loadDraft<Draft>(DRAFT_KEY);
    if (!draft?.messages?.length) return false;
    setState({
      mode: draft.mode,
      messages: draft.messages,
      profile: draft.profile,
      outstanding: draft.outstanding ?? [],
      status: "idle",
      started: true,
      readyForRequest: draft.readyForRequest ?? false,
      announcement: "",
    });
    return true;
  }, []);

  // Session-scoped persistence — a field user who taps a link does not lose
  // everything they have typed.
  React.useEffect(() => {
    if (!state.started) return;
    const draft: Draft = {
      mode: state.mode,
      messages: state.messages,
      profile: state.profile,
      outstanding: state.outstanding,
      readyForRequest: state.readyForRequest,
    };
    leadProvider.saveDraft(DRAFT_KEY, draft);
  }, [
    state.started,
    state.mode,
    state.messages,
    state.profile,
    state.outstanding,
    state.readyForRequest,
  ]);

  const start = React.useCallback(
    async (mode: ConversationMode, seedText?: string) => {
      setState((s) => ({
        ...s,
        mode,
        status: "starting",
        started: true,
        messages: seedText ? [userMessage(seedText)] : [],
        profile: emptyProfile(mode),
        readyForRequest: false,
      }));
      track("ai_conversation_started", { mode, seeded: Boolean(seedText) });

      const turn = await conversationProvider.start(mode, seedText);
      setState((s) => ({
        ...s,
        mode: turn.profile.mode,
        messages: [...s.messages, ...turn.messages],
        profile: turn.profile,
        outstanding: turn.outstanding,
        readyForRequest: turn.readyForRequest,
        status: "idle",
        announcement: lastAssistantText(turn.messages),
      }));
    },
    [],
  );

  const send = React.useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const outgoing = userMessage(trimmed);
      const history = stateRef.current.messages;
      const profile = stateRef.current.profile;

      setState((s) => ({
        ...s,
        messages: [...s.messages, outgoing],
        status: "thinking",
        started: true,
      }));

      const turn = await conversationProvider.send(history, profile, trimmed);

      setState((s) => ({
        ...s,
        mode: turn.profile.mode,
        messages: [...s.messages, ...turn.messages],
        profile: turn.profile,
        outstanding: turn.outstanding,
        readyForRequest: turn.readyForRequest || s.readyForRequest,
        status: "idle",
        announcement: lastAssistantText(turn.messages),
      }));

      if (turn.messages.some((m) => m.recommendations?.length)) {
        track("ai_recommendation_viewed", {
          mode: turn.profile.mode,
          count:
            turn.messages.find((m) => m.recommendations?.length)?.recommendations
              ?.length ?? 0,
        });
      }
    },
    [],
  );

  const attach = React.useCallback(async (file: File) => {
    const history = stateRef.current.messages;
    const profile = stateRef.current.profile;

    setState((s) => ({ ...s, status: "thinking", started: true }));

    track("file_uploaded", { kind: file.type || "unknown", bytes: file.size });

    const turn = await conversationProvider.attach(history, profile, {
      name: file.name,
      size: file.size,
      type: file.type,
    });

    setState((s) => ({
      ...s,
      messages: [...s.messages, ...turn.messages],
      profile: turn.profile,
      outstanding: turn.outstanding,
      status: "idle",
      announcement: lastAssistantText(turn.messages),
    }));
  }, []);

  /** Direct edits from the Job Profile panel — the user always outranks the engine. */
  const updateProfile = React.useCallback((patch: Partial<JobProfile>) => {
    setState((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
  }, []);

  const reset = React.useCallback(() => {
    leadProvider.clearDraft(DRAFT_KEY);
    setState({
      mode: initialMode,
      messages: [],
      profile: emptyProfile(initialMode),
      outstanding: [],
      status: "idle",
      started: false,
      readyForRequest: false,
      announcement: "",
    });
  }, [initialMode]);

  return { state, busy, start, send, attach, reset, restore, updateProfile };
}

function lastAssistantText(messages: ConversationMessage[]): string {
  const assistant = messages.filter((m) => m.role === "assistant");
  const last = assistant[assistant.length - 1];
  if (!last) return "";
  if (last.question) return `${last.text} ${last.question.prompt}`.trim();
  return last.text;
}

export const CONVERSATION_DRAFT_KEY = DRAFT_KEY;
