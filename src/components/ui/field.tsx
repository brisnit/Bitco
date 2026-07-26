"use client";

import { AlertCircle, ChevronDown } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";

const controlBase = [
  "w-full rounded-sm border-2 bg-white px-3.5 text-navy",
  "border-navy/18 placeholder:text-navy/62",
  "transition-colors duration-150",
  "hover:border-navy/32 focus:border-orange focus:outline-none",
  "focus-visible:outline-3 focus-visible:outline-orange focus-visible:outline-offset-2",
  "disabled:bg-navy/[0.04] disabled:text-navy/65",
].join(" ");

export interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (props: {
    id: string;
    "aria-describedby": string | undefined;
    "aria-invalid": boolean | undefined;
    "aria-required": boolean | undefined;
  }) => React.ReactNode;
}

/** Label + hint + error wrapper. Every control in the app uses this. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="font-display text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-navy/80"
      >
        {label}
        {required ? (
          <span className="ml-1 text-orange" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 font-sans text-[0.6875rem] font-medium normal-case tracking-normal text-navy/65">
            optional
          </span>
        )}
      </label>
      {hint ? (
        <p id={hintId} className="text-[0.8125rem] leading-snug text-navy/65">
          {hint}
        </p>
      ) : null}
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        "aria-required": required || undefined,
      })}
      {error ? (
        <p
          id={errorId}
          className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-error"
        >
          <AlertCircle aria-hidden className="h-4 w-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Input({
  className,
  invalid,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      className={cn(
        controlBase,
        "h-12",
        invalid && "border-error",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  invalid,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      className={cn(
        controlBase,
        "min-h-32 resize-y py-3 leading-relaxed",
        invalid && "border-error",
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  invalid,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <div className="relative">
      <select
        className={cn(
          controlBase,
          "h-12 appearance-none pr-10",
          invalid && "border-error",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/65"
      />
    </div>
  );
}

export function Checkbox({
  id,
  label,
  description,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  description?: string;
}) {
  const descId = description ? `${id}-desc` : undefined;
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-sm border-2 border-navy/18 bg-white p-4",
        "has-checked:border-orange has-checked:bg-orange/[0.05]",
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        aria-describedby={descId}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[#ff6100]"
        {...props}
      />
      <div className="flex flex-col gap-1">
        <label
          htmlFor={id}
          className="font-display text-sm font-bold leading-tight text-navy"
        >
          {label}
        </label>
        {description ? (
          <p id={descId} className="text-[0.8125rem] leading-snug text-navy/72">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Searchable combo input — a text field backed by a datalist. Chosen over a
 * long <select> because field users on phones do a better job typing than
 * scrolling a 40-item dropdown.
 */
export function ComboInput({
  id,
  options,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  options: string[];
}) {
  const listId = `${id}-options`;
  return (
    <>
      <input
        id={id}
        list={listId}
        autoComplete="off"
        className={cn(controlBase, "h-12", className)}
        {...props}
      />
      <datalist id={listId}>
        {options.map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>
    </>
  );
}
