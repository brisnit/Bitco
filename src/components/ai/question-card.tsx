"use client";

import { HelpCircle } from "lucide-react";
import * as React from "react";
import { track } from "@/lib/analytics";
import { slotLabels } from "@/lib/data/labels";
import type { AssistantQuestion } from "@/lib/types";

export function QuestionCard({
  question,
  onAnswer,
  disabled,
}: {
  question: AssistantQuestion;
  onAnswer: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="rounded-md border-2 border-cyan/25 bg-cyan/[0.06] p-5">
      <div className="flex items-start gap-3">
        <HelpCircle
          aria-hidden
          className="mt-0.5 h-5 w-5 shrink-0 text-cyan"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="eyebrow text-cyan/80">{slotLabels[question.slot]}</p>
          <h3 className="text-lg text-warm-white">{question.prompt}</h3>
          {question.helper ? (
            <p className="text-[0.8125rem] leading-relaxed text-warm-white/68">
              {question.helper}
            </p>
          ) : null}
        </div>
      </div>

      {question.options?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {question.options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  track("ai_question_answered", {
                    slot: question.slot,
                    method: "chip",
                  });
                  onAnswer(option.value);
                }}
                className="rounded-sm border-2 border-white/20 bg-white/[0.06] px-3.5 py-2.5 text-sm font-medium text-warm-white/88 transition-colors hover:border-amber hover:bg-white/12 hover:text-warm-white disabled:opacity-45"
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {question.allowFreeText ? (
        <p className="mt-4 text-[0.8125rem] text-warm-white/60">
          {question.inputHint
            ? `Or type it below — ${question.inputHint}.`
            : "Or answer in your own words below."}
        </p>
      ) : null}
    </div>
  );
}
