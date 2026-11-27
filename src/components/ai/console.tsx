"use client";

import { ArrowRight, RotateCcw, ShieldCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { AiPromptField, PromptChips } from "@/components/ai/prompt-field";
import { JobProfilePanel } from "@/components/ai/job-profile";
import { MessageBubble, ThinkingIndicator } from "@/components/ai/message";
import { ModeSelector, conversationModes } from "@/components/ai/modes";
import { useConversation } from "@/components/ai/use-conversation";
import { track } from "@/lib/analytics";
import { leadProvider } from "@/lib/providers";
import { AI_DISCLAIMER } from "@/lib/site";
import type { ConversationMode, Recommendation } from "@/lib/types";
import { cn } from "@/lib/utils";

export const QUOTE_PREFILL_KEY = "quote-prefill";

const MODE_PARAM: Record<string, ConversationMode> = {
  "find-a-bit": "find-a-bit",
  replace: "replace-a-tool",
  "replace-a-tool": "replace-a-tool",
  diagnose: "diagnose",
  custom: "custom-solution",
  "custom-solution": "custom-solution",
  upload: "upload",
};

export function AiConsole() {
  const router = useRouter();
  const params = useSearchParams();
  const { state, busy, start, send, attach, reset, restore, updateProfile } =
    useConversation();

  const streamRef = React.useRef<HTMLDivElement>(null);
  const endRef = React.useRef<HTMLDivElement>(null);
  const bootstrapped = React.useRef(false);

  const seededQuery = params.get("q") ?? params.get("topic") ?? "";
  const seededMode = MODE_PARAM[params.get("mode") ?? ""] ?? "find-a-bit";

  // Kick off from a hero prompt, a category link, or a restored draft.
  React.useEffect(() => {
    if (bootstrapped.current) return;
    bootstrapped.current = true;

    if (seededQuery) {
      const seed = params.get("topic")
        ? `I'm looking at ${seededQuery}. Help me work out whether it fits my job.`
        : seededQuery;
      void start(seededMode, seed);
      return;
    }
    restore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll only when the user is already near the bottom — never yank the
  // view out from under someone reading an earlier answer.
  React.useEffect(() => {
    const container = streamRef.current;
    if (!container) return;
    const distance =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    if (distance < 220) {
      endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    }
  }, [state.messages.length, state.status]);

  const latestRecommendations = React.useMemo<Recommendation[]>(() => {
    for (let i = state.messages.length - 1; i >= 0; i -= 1) {
      const recs = state.messages[i].recommendations;
      if (recs?.length) return recs;
    }
    return [];
  }, [state.messages]);

  const prepareRequest = (family?: string) => {
    leadProvider.saveDraft(QUOTE_PREFILL_KEY, {
      profile: state.profile,
      transcript: state.messages,
      recommendations: latestRecommendations,
      preferredFamily: family ?? latestRecommendations[0]?.familyName ?? "",
    });
    track("ai_request_prepared", {
      family: family ?? latestRecommendations[0]?.familyName ?? "unspecified",
      messages: state.messages.length,
    });
    router.push("/quote?from=ai");
  };

  const activeMode = conversationModes.find((m) => m.mode === state.mode);

  return (
    <div className="on-dark relative isolate border-b-2 border-orange bg-ink text-warm-white">
      <div aria-hidden className="absolute inset-0 -z-10 surface-atmos opacity-60" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,23,34,0.4),#101722_420px)]"
      />
      <div className="container-shell py-8 md:py-12">
        {/* Console header */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow flex items-center gap-3 text-cyan">
              <span aria-hidden className="inline-block h-0.5 w-7 bg-orange" />
              Bitco AI
            </p>
            <h1 className="display-3 mt-2 text-warm-white">
              {state.started
                ? (activeMode?.title ?? "Bitco AI")
                : "Tell us what you're drilling."}
            </h1>
            <p className="mt-2 max-w-xl text-warm-white/68">
              {state.started
                ? "Answer what you can. Bitco AI organizes the requirement; a specialist confirms it."
                : "Describe the formation, hole size, rig, or problem. Bitco AI will help organize your requirements and connect you with the right downhole tooling."}
            </p>
          </div>
          {state.started ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center gap-2 rounded-sm border-2 border-white/22 px-4 font-display text-sm font-bold text-warm-white/88 transition-colors hover:border-white/50"
            >
              <RotateCcw aria-hidden className="h-4 w-4" />
              Start over
            </button>
          ) : null}
        </div>

        {!state.started ? (
          <StartScreen
            onStartMode={(mode, starter) => {
              if (starter) void start(mode, starter);
              else void start(mode);
            }}
            onSubmitPrompt={(text) => void start("find-a-bit", text)}
            onAttach={(file) => {
              void start("upload").then(() => attach(file));
            }}
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_25rem]">
            {/* Stream */}
            <div className="flex min-w-0 flex-col rounded-md border border-white/12 bg-ink/40">
              <div
                ref={streamRef}
                className="console-scroll flex max-h-[62vh] min-h-96 flex-col gap-6 overflow-y-auto p-5 md:max-h-[68vh] md:p-6"
              >
                {state.messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    busy={busy}
                    onAnswer={(value) => void send(value)}
                    onRequest={(_, familyName) => prepareRequest(familyName)}
                  />
                ))}
                {busy ? <ThinkingIndicator /> : null}
                <div ref={endRef} />
              </div>

              {/* Live region: announces new assistant output without moving focus. */}
              <p aria-live="polite" className="sr-only">
                {state.announcement}
              </p>

              <div className="border-t border-white/10 p-4 md:p-5">
                <AiPromptField
                  source="console"
                  label="Your answer"
                  placeholder="Answer here, or add anything else about the job."
                  submitLabel="Send"
                  disabled={busy}
                  onSubmit={(text) => void send(text)}
                  onAttach={(file) => void attach(file)}
                />
                <p className="mt-3 flex items-start gap-2 text-[0.75rem] leading-relaxed text-warm-white/55">
                  <ShieldCheck
                    aria-hidden
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan"
                  />
                  {AI_DISCLAIMER}
                </p>
              </div>
            </div>

            {/* Job profile */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-md border border-white/12 bg-ink/40">
                <JobProfilePanel
                  profile={state.profile}
                  outstanding={state.outstanding}
                  onChange={updateProfile}
                />
                <div className="border-t border-white/10 p-5">
                  <button
                    type="button"
                    onClick={() => prepareRequest()}
                    disabled={!state.readyForRequest}
                    className={cn(
                      "inline-flex h-13 w-full items-center justify-center gap-2 rounded-sm px-5",
                      "font-display text-sm font-bold transition-colors",
                      state.readyForRequest
                        ? "bg-orange text-ink hover:bg-orange-600 hover:text-white"
                        : "cursor-not-allowed border-2 border-white/15 text-warm-white/55",
                    )}
                  >
                    Send this to Bitco
                    <ArrowRight aria-hidden className="h-4 w-4" />
                  </button>
                  <p className="mt-2.5 text-[0.75rem] leading-relaxed text-warm-white/55">
                    {state.readyForRequest
                      ? "Opens a pre-filled request. You review everything before it goes."
                      : "Answer a couple more questions and this will open a pre-filled request."}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function StartScreen({
  onStartMode,
  onSubmitPrompt,
  onAttach,
}: {
  onStartMode: (mode: ConversationMode, starter: string) => void;
  onSubmitPrompt: (text: string) => void;
  onAttach: (file: File) => void;
}) {
  const [draft, setDraft] = React.useState("");

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-6 rounded-md border border-white/12 bg-ink/40 p-5 md:p-7">
        <AiPromptField
          source="console-start"
          value={draft}
          onValueChange={setDraft}
          onSubmit={onSubmitPrompt}
          onAttach={onAttach}
          autoFocus
        />

        <div>
          <p className="eyebrow mb-3 text-warm-white/55">
            Or start from one of these
          </p>
          <PromptChips onSelect={(prompt) => setDraft(prompt)} />
          <p className="mt-3 text-[0.8125rem] text-warm-white/55">
            Tap one to load it into the box, then edit it to match your job.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="eyebrow text-warm-white/55">Pick a starting point</p>
        <ModeSelector
          className="sm:grid-cols-1"
          onSelect={(mode, starter) => onStartMode(mode, starter)}
        />
      </div>
    </div>
  );
}
