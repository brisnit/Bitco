import * as React from "react";
import { cn } from "@/lib/utils";

export interface SpecRow {
  label: string;
  value: React.ReactNode;
}

/**
 * Specification table. Rendered as a real <table> so screen readers and
 * copy-paste into a purchase order both behave.
 */
export function SpecTable({
  rows,
  caption,
  className,
  onDark = false,
  dense = false,
}: {
  rows: SpecRow[];
  caption?: string;
  className?: string;
  onDark?: boolean;
  dense?: boolean;
}) {
  return (
    <table
      className={cn(
        "w-full border-collapse text-left text-sm",
        onDark ? "text-warm-white/88" : "text-navy",
        className,
      )}
    >
      {caption ? (
        <caption
          className={cn(
            "eyebrow pb-3 text-left",
            onDark ? "text-cyan" : "text-orange-700",
          )}
        >
          {caption}
        </caption>
      ) : null}
      <tbody>
        {rows.map((row, i) => (
          <tr
            key={`${row.label}-${i}`}
            className={cn(
              "border-b",
              onDark ? "border-white/10" : "border-navy/10",
              i === rows.length - 1 && "border-b-0",
            )}
          >
            <th
              scope="row"
              className={cn(
                "w-2/5 pr-4 align-top font-display text-[0.8125rem] font-bold uppercase tracking-[0.06em]",
                dense ? "py-2" : "py-3",
                onDark ? "text-warm-white/62" : "text-navy/65",
              )}
            >
              {row.label}
            </th>
            <td
              className={cn(
                "align-top leading-relaxed",
                dense ? "py-2" : "py-3",
              )}
            >
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
