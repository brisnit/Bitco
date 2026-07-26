"use client";

import { ClipboardList, Paperclip, Pencil, Check } from "lucide-react";
import * as React from "react";
import { applicationBySlug } from "@/lib/data/applications";
import { circulationLabels, slotLabels } from "@/lib/data/labels";
import type { JobProfile, SlotKey } from "@/lib/types";
import { formatInches, parseDiameterInches } from "@/lib/utils";

const EMPTY = "—";

function summaryRows(profile: JobProfile) {
  const app = profile.application
    ? applicationBySlug.get(profile.application)
    : undefined;

  return [
    { label: "Application", value: app?.name ?? profile.industryLabel ?? EMPTY },
    {
      label: "Hole size",
      value: profile.diameterInches
        ? formatInches(profile.diameterInches)
        : (profile.diameterLabel ?? EMPTY),
    },
    { label: "Formation", value: profile.formation ?? EMPTY },
    { label: "Rig or system", value: profile.rig ?? EMPTY },
    { label: "Connection", value: profile.connection ?? EMPTY },
    {
      label: "Circulation",
      value: profile.circulation
        ? circulationLabels[profile.circulation]
        : EMPTY,
    },
    {
      label: "Depth",
      value: profile.depthFeet ? `${profile.depthFeet.toLocaleString()} ft` : EMPTY,
    },
    { label: "Current tool", value: profile.partNumber ?? profile.currentTool ?? EMPTY },
    { label: "Performance issue", value: profile.problem ?? EMPTY },
    {
      label: "Condition",
      value:
        profile.conditionPreference === "open"
          ? "Open to options"
          : Array.isArray(profile.conditionPreference)
            ? profile.conditionPreference.join(", ")
            : EMPTY,
    },
    { label: "Quantity", value: profile.quantity ? String(profile.quantity) : EMPTY },
    { label: "Timeline", value: profile.timeline ?? EMPTY },
    { label: "Delivery location", value: profile.location ?? EMPTY },
  ];
}

const editableFields: {
  key: keyof JobProfile;
  label: string;
  hint?: string;
  type?: "text" | "number";
}[] = [
  { key: "diameterLabel", label: "Hole diameter", hint: 'e.g. 12-1/4"' },
  { key: "formation", label: "Formation" },
  { key: "connection", label: "Connection" },
  { key: "rig", label: "Rig or drive system" },
  { key: "quantity", label: "Quantity", type: "number" },
  { key: "timeline", label: "Needed by" },
  { key: "location", label: "Delivery location" },
];

export function JobProfilePanel({
  profile,
  outstanding,
  onChange,
  className,
}: {
  profile: JobProfile;
  outstanding: SlotKey[];
  onChange: (patch: Partial<JobProfile>) => void;
  className?: string;
}) {
  const [editing, setEditing] = React.useState(false);
  const rows = summaryRows(profile);
  const filled = rows.filter((r) => r.value !== EMPTY).length;

  return (
    <div className={className}>
      <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <ClipboardList aria-hidden className="h-5 w-5 text-amber" />
          <div>
            <h2 className="font-display text-base font-bold text-warm-white">
              Job Profile
            </h2>
            <p className="text-[0.75rem] text-warm-white/60">
              {filled} of {rows.length} fields captured
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-2.5 py-1.5 font-display text-[0.75rem] font-bold text-warm-white/80 transition-colors hover:border-amber hover:text-warm-white"
        >
          {editing ? (
            <>
              <Check aria-hidden className="h-3.5 w-3.5" />
              Done
            </>
          ) : (
            <>
              <Pencil aria-hidden className="h-3.5 w-3.5" />
              Adjust
            </>
          )}
        </button>
      </div>

      {editing ? (
        <div className="flex flex-col gap-4 p-5">
          <p className="text-[0.8125rem] leading-relaxed text-warm-white/62">
            Correct anything Bitco AI read wrong. Your entry wins over what the
            assistant inferred.
          </p>
          {editableFields.map((field) => {
            const id = `profile-${String(field.key)}`;
            const raw = profile[field.key];
            const value =
              typeof raw === "string" || typeof raw === "number" ? String(raw) : "";
            return (
              <div key={String(field.key)} className="flex flex-col gap-1.5">
                <label
                  htmlFor={id}
                  className="font-display text-[0.75rem] font-bold uppercase tracking-[0.08em] text-warm-white/68"
                >
                  {field.label}
                </label>
                <input
                  id={id}
                  type={field.type ?? "text"}
                  inputMode={field.type === "number" ? "numeric" : undefined}
                  value={value}
                  placeholder={field.hint}
                  onChange={(e) => {
                    const next = e.target.value;
                    if (field.key === "quantity") {
                      onChange({ quantity: next ? Number(next) : undefined });
                      return;
                    }
                    if (field.key === "diameterLabel") {
                      const parsed = parseDiameterInches(next);
                      onChange({
                        diameterLabel: next,
                        diameterInches: parsed ?? undefined,
                      });
                      return;
                    }
                    onChange({ [field.key]: next } as Partial<JobProfile>);
                  }}
                  className="h-11 rounded-sm border-2 border-white/18 bg-white/[0.06] px-3 text-warm-white placeholder:text-warm-white/50 focus:border-amber focus:outline-none"
                />
              </div>
            );
          })}
        </div>
      ) : (
        <dl className="flex flex-col px-5 py-2">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-start justify-between gap-4 border-b border-white/[0.07] py-2.5 last:border-b-0"
            >
              <dt className="font-display text-[0.75rem] font-bold uppercase tracking-[0.07em] text-warm-white/55">
                {row.label}
              </dt>
              <dd
                className={
                  row.value === EMPTY
                    ? "text-right text-sm text-warm-white/45"
                    : "text-right text-sm text-warm-white/90"
                }
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {profile.attachments?.length ? (
        <div className="border-t border-white/10 px-5 py-4">
          <h3 className="eyebrow mb-2 text-warm-white/55">Attachments</h3>
          <ul className="flex flex-col gap-1.5">
            {profile.attachments.map((a) => (
              <li
                key={a.id}
                className="flex items-center gap-2 text-[0.8125rem] text-warm-white/75"
              >
                <Paperclip aria-hidden className="h-3.5 w-3.5 text-cyan" />
                {a.name}
                <span className="text-warm-white/55">· {a.sizeLabel}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[0.75rem] text-warm-white/55">
            Received and attached to the request. Not analysed automatically.
          </p>
        </div>
      ) : null}

      {outstanding.length ? (
        <div className="border-t border-white/10 px-5 py-4">
          <h3 className="eyebrow mb-2 text-amber">Still needed</h3>
          <ul className="flex flex-wrap gap-1.5">
            {outstanding.map((slot) => (
              <li
                key={slot}
                className="rounded-sm border border-amber/35 bg-amber/[0.09] px-2 py-1 text-[0.75rem] text-amber"
              >
                {slotLabels[slot]}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
