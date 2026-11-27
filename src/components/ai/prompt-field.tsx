"use client";

import { ArrowRight, Mic, Paperclip, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const EXAMPLE_PROMPTS = [
  'I need a 12¼-inch bit for hard abrasive rock.',
  "Help me find a tricone for a water well.",
  'I need to open an existing hole to 24 inches.',
  "My current bit is losing teeth too quickly.",
  "Do you have a replacement available on the West Coast?",
  "I have a photo but do not know what bit this is.",
  "I need a custom tool for an unusual application.",
];

export function PromptChips({
  prompts = EXAMPLE_PROMPTS,
  onSelect,
  onDark = true,
  className,
  limit,
}: {
  prompts?: string[];
  onSelect: (prompt: string) => void;
  onDark?: boolean;
  className?: string;
  limit?: number;
}) {
  const list = limit ? prompts.slice(0, limit) : prompts;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {list.map((prompt) => (
        <li key={prompt}>
          <button
            type="button"
            onClick={() => {
              track("ai_prompt_chip_selected", { prompt });
              onSelect(prompt);
            }}
            className={cn(
              "rounded-sm border px-3 py-2 text-left text-[0.8125rem] leading-snug transition-colors",
              onDark
                ? "border-white/18 bg-white/[0.05] text-warm-white/80 hover:border-amber/60 hover:bg-white/10 hover:text-warm-white"
                : "border-navy/18 bg-white text-navy/80 hover:border-orange hover:text-navy",
            )}
          >
            {prompt}
          </button>
        </li>
      ))}
    </ul>
  );
}

export interface AiPromptFieldProps {
  /** Called with the composed text. When omitted, routes to /find-your-bit. */
  onSubmit?: (text: string) => void;
  onAttach?: (file: File) => void;
  placeholder?: string;
  label?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  submitLabel?: string;
  onDark?: boolean;
  className?: string;
  source: string;
}

/**
 * The Bitco AI input. Large tap targets, autogrowing textarea, Enter to send
 * (Shift+Enter for a newline), and an attach control that never claims the
 * file was analysed.
 */
export function AiPromptField({
  onSubmit,
  onAttach,
  placeholder = "Describe the hole, the formation, the rig — or the problem.",
  label = "Describe what you're drilling",
  value,
  onValueChange,
  disabled,
  autoFocus,
  submitLabel = "Ask Bitco AI",
  onDark = true,
  className,
  source,
}: AiPromptFieldProps) {
  const router = useRouter();
  const [internal, setInternal] = React.useState("");
  const [listening, setListening] = React.useState(false);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);
  const fieldId = React.useId();

  const controlled = value !== undefined;
  const text = controlled ? value : internal;

  const setText = (next: string) => {
    if (controlled) onValueChange?.(next);
    else setInternal(next);
  };

  React.useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [text]);

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    if (onSubmit) {
      onSubmit(trimmed);
      setText("");
      return;
    }
    track("ai_conversation_started", { location: source, seeded: true });
    router.push(`/find-your-bit?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <label
        htmlFor={fieldId}
        className={cn(
          "eyebrow",
          onDark ? "text-cyan" : "text-orange-700",
        )}
      >
        {label}
      </label>

      <div
        className={cn(
          "flex flex-col gap-3 rounded-md border-2 p-3 transition-colors sm:flex-row sm:items-end",
          onDark
            ? "border-white/18 bg-white/[0.06] focus-within:border-amber"
            : "border-navy/20 bg-white focus-within:border-orange",
        )}
      >
        <textarea
          id={fieldId}
          ref={textareaRef}
          value={text}
          autoFocus={autoFocus}
          disabled={disabled}
          rows={2}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder={placeholder}
          className={cn(
            "min-h-14 w-full resize-none bg-transparent px-2 py-2 text-base leading-relaxed outline-none",
            onDark
              ? "text-warm-white placeholder:text-warm-white/55"
              : "text-navy placeholder:text-navy/72",
          )}
        />

        <div className="flex shrink-0 items-center gap-2 self-stretch sm:self-end">
          {onAttach ? (
            <>
              <input
                ref={fileRef}
                type="file"
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                aria-label="Attach a photo or specification sheet"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onAttach(file);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={disabled}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-sm border-2 transition-colors",
                  onDark
                    ? "border-white/20 text-warm-white/78 hover:border-white/45 hover:text-warm-white"
                    : "border-navy/18 text-navy/75 hover:border-navy/40 hover:text-navy",
                )}
              >
                <Paperclip aria-hidden className="h-5 w-5" />
                <span className="sr-only">Attach a photo or specification sheet</span>
              </button>
            </>
          ) : null}

          <button
            type="button"
            aria-pressed={listening}
            onClick={() => setListening((v) => !v)}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-sm border-2 transition-colors",
              listening
                ? "border-orange bg-orange/15 text-orange"
                : onDark
                  ? "border-white/20 text-warm-white/78 hover:border-white/45 hover:text-warm-white"
                  : "border-navy/18 text-navy/75 hover:border-navy/40 hover:text-navy",
            )}
          >
            <Mic aria-hidden className="h-5 w-5" />
            <span className="sr-only">
              Voice input — visual prototype, not yet capturing audio
            </span>
          </button>

          <button
            type="button"
            onClick={submit}
            disabled={disabled || !text.trim()}
            className={cn(
              "flex h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-orange px-5",
              "font-display text-sm font-bold text-ink transition-colors",
              "hover:bg-orange-600 hover:text-white active:bg-orange-700",
              "disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none",
            )}
          >
            <Sparkles aria-hidden className="h-4 w-4" />
            {submitLabel}
            <ArrowRight aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </div>

      {listening ? (
        <p
          role="status"
          className={cn(
            "text-[0.8125rem]",
            onDark ? "text-amber" : "text-orange-700",
          )}
        >
          Voice capture is a visual prototype in this build — type your
          description for now.
        </p>
      ) : null}
    </div>
  );
}
