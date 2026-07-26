import type { ServiceOffering } from "@/lib/types";

/**
 * Service offerings — EDITABLE MOCK CONTENT.
 *
 * `pendingConfirmation: true` marks an offering that has NOT been confirmed
 * by Bitco. Those cards render a visible "subject to confirmation" note in
 * the UI. Set the flag to false only after client sign-off.
 */
export const services: ServiceOffering[] = [
  {
    slug: "tool-sourcing",
    name: "Find a replacement",
    outcome: "Get the tool you need, in the size you need, without a long search.",
    summary:
      "Tell us the size, connection and formation. We work from inventory first and from our supply network when the item is not on the shelf.",
    whatHappens: [
      "You describe the tool by size, connection and job — or send a photo of what came out of the hole.",
      "A specialist checks what is on hand and what can be sourced.",
      "You get options with a clear availability status, not a maybe.",
    ],
    bringUs: [
      "Hole diameter and connection",
      "Formation and depth",
      "Rig or drive system",
      "Photo or part number of the current tool",
    ],
    pendingConfirmation: false,
    icon: "search",
  },
  {
    slug: "product-identification",
    name: "Identify what you have",
    outcome: "Put a name and a size to an unmarked tool.",
    summary:
      "Worn stamps, no paperwork, a tool that came with the rig. Photos and a few measurements are usually enough for a specialist to narrow it down.",
    whatHappens: [
      "Send photos of the tool — face, side profile, connection and any stamping.",
      "Add measured OD, connection and where it was running.",
      "A specialist identifies the family and likely size range, then confirms replacement options.",
    ],
    bringUs: [
      "Clear photos in daylight, tool cleaned off",
      "Measured outside diameter",
      "Connection measurements or a thread gauge reading",
      "What rig it was on and what it was drilling",
    ],
    pendingConfirmation: false,
    icon: "scan",
  },
  {
    slug: "application-review",
    name: "Improve fit for the application",
    outcome: "Stop paying for tooling that does not match the ground.",
    summary:
      "When bit life, penetration rate or hole quality is not where it should be, the fix is usually a selection or parameter change rather than a different brand.",
    whatHappens: [
      "We review the interval, the formation and what the rig can actually deliver.",
      "We look at dull condition and run history if you have it.",
      "You get a recommendation with the reasoning attached, so you can judge it.",
    ],
    bringUs: [
      "Run records or footage per bit",
      "Photos of dull bits",
      "Available weight on bit, RPM and flow",
      "Formation description by interval",
    ],
    pendingConfirmation: true,
    icon: "clipboard-check",
  },
  {
    slug: "rebuild",
    name: "Rebuild and repair coordination",
    outcome: "Extend serviceable life instead of buying new every time.",
    summary:
      "Many tools are worth rebuilding — hole openers, stabilizers, some fixed cutter bits. We coordinate evaluation and rebuild work and tell you plainly when a tool is not worth it.",
    whatHappens: [
      "Send the tool or send photos for a first assessment.",
      "You get an honest read on whether rebuild makes economic sense.",
      "If it does, we coordinate the work and the return.",
    ],
    bringUs: [
      "The tool, or detailed photos of the worn areas",
      "Run history if available",
      "Your target return date",
    ],
    pendingConfirmation: true,
    icon: "wrench",
  },
  {
    slug: "retipping",
    name: "Retipping",
    outcome: "Renew the cutting structure on tools that still have a good body.",
    summary:
      "Drag bits, fixed blade openers and some reamers wear out at the tips long before the body is finished. Retipping puts the cutting edge back.",
    whatHappens: [
      "Evaluation of body condition and remaining wall.",
      "Carbide selection matched to the ground you are drilling.",
      "Retipped tool returned with the cutting structure renewed.",
    ],
    bringUs: [
      "The tool",
      "The formation it runs in",
      "Any history of blade damage or breakage",
    ],
    pendingConfirmation: true,
    icon: "flame",
  },
  {
    slug: "custom-machining",
    name: "Custom machining and tooling",
    outcome: "Get a tool built for the job when nothing standard fits.",
    summary:
      "Odd diameters, legacy connections, tight clearances and one-off field problems. Scope starts with what the tool has to do downhole.",
    whatHappens: [
      "Specialist review of the requirement and the rig constraints.",
      "Drawing and scope prepared for your approval.",
      "Fabrication after sign-off, with a confirmed lead time.",
    ],
    bringUs: [
      "Required OD, ID and length",
      "Connection and thread form on both ends",
      "Torque and pull requirements",
      "Formation, depth and any clearance limits",
    ],
    pendingConfirmation: true,
    icon: "settings",
  },
  {
    slug: "hole-opening",
    name: "Hole opening support",
    outcome: "Enlarge an existing bore without guessing at the assembly.",
    summary:
      "Hole opener selection turns on three numbers most people do not have in front of them: pilot diameter, finished diameter and connection. We work through the assembly with you.",
    whatHappens: [
      "Confirm pilot size, finished size and connection.",
      "Review formation and available torque.",
      "Match opener, pilot section and stabilization as an assembly.",
    ],
    bringUs: [
      "Existing pilot hole diameter",
      "Required finished diameter",
      "Drill pipe connection",
      "Rig torque and pull-down capacity",
    ],
    pendingConfirmation: true,
    icon: "circle-dot",
  },
  {
    slug: "surplus-evaluation",
    name: "Surplus and used tool evaluation",
    outcome: "Turn idle tooling into something useful — cash, credit or reuse.",
    summary:
      "Yards accumulate tooling. Some of it is serviceable, some is worth rebuilding, some is scrap. An evaluation tells you which is which.",
    whatHappens: [
      "Send an inventory list and photos.",
      "We assess condition, family and likely demand.",
      "You get a read on what is worth keeping, selling or rebuilding.",
    ],
    bringUs: [
      "List of what you have with sizes if known",
      "Photos of connections and cutting structures",
      "Location of the tooling",
    ],
    pendingConfirmation: true,
    icon: "package",
  },
];

export const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

export function serviceName(slug: string): string {
  return serviceBySlug.get(slug)?.name ?? slug;
}
