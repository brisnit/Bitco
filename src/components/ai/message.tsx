"use client";

import { FileCheck2, Sparkles, User } from "lucide-react";
import * as React from "react";
import { RecommendationCard } from "@/components/ai/recommendation-card";
import type { ConversationMessage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { QuestionCard } from "./question-card";

export function MessageBubble({
  message,
  onAnswer,
  onRequest,
  busy,
}: {
  message: ConversationMessage;
  onAnswer: (value: string) => void;
  onRequest: (recommendationId: string, family: string) => void;
  busy: boolean;
}) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="flex max-w-[85%] items-start gap-3">
          <div className="rounded-md rounded-tr-xs border border-white/14 bg-white/[0.08] px-4 py-3 text-warm-white">
            <p className="text-[0.9375rem] leading-relaxed">{message.text}</p>
            {message.attachment ? (
              <p className="mt-2 flex items-center gap-2 rounded-sm border border-cyan/30 bg-cyan/10 px-2.5 py-1.5 text-[0.8125rem] text-cyan">
                <FileCheck2 aria-hidden className="h-4 w-4" />
                {message.attachment.name} · {message.attachment.sizeLabel}
              </p>
            ) : null}
          </div>
          <span
            aria-hidden
            className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-white/10 text-warm-white/74"
          >
            <User className="h-4 w-4" />
          </span>
        </div>
      </div>
    );
  }

  const hasBody = message.text.trim().length > 0;

  return (
    <div className="flex items-start gap-3">
      <span
        aria-hidden
        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange text-white"
      >
        <Sparkles className="h-4 w-4" />
      </span>

      <div className="flex w-full min-w-0 flex-col gap-3">
        {hasBody ? (
          <div className="max-w-[92%]">
            <p className="eyebrow mb-1.5 text-cyan">Bitco AI</p>
            <p className="text-[0.9375rem] leading-relaxed text-warm-white/90">
              {message.text}
            </p>
          </div>
        ) : null}

        {message.question ? (
          <QuestionCard
            question={message.question}
            onAnswer={onAnswer}
            disabled={busy}
          />
        ) : null}

        {message.recommendations?.length ? (
          <div className="flex flex-col gap-4">
            {message.recommendations.map((rec) => (
              <RecommendationCard
                key={rec.id}
                recommendation={rec}
                onRequest={() => onRequest(rec.id, rec.familyName)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-3" role="status">
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange text-white"
      >
        <Sparkles className="h-4 w-4" />
      </span>
      <span className="flex items-center gap-1.5 text-[0.8125rem] text-warm-white/62">
        <span className="flex gap-1" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn("h-1.5 w-1.5 rounded-full bg-cyan animate-dot")}
              style={{ animationDelay: `${i * 140}ms` }}
            />
          ))}
        </span>
        Working through it
      </span>
    </div>
  );
}
