import { familyBySlug, productFamilies } from "@/lib/data/families";
import { availabilityLabels } from "@/lib/data/labels";
import type {
  AvailabilityStatus,
  FamilySlug,
  JobProfile,
  MatchLabel,
  Product,
  Recommendation,
  SlotKey,
} from "@/lib/types";
import { formatInches } from "@/lib/utils";
import { PROBLEM_LABELS } from "./extract";
import { coreSlots } from "./questions";

/**
 * Deterministic recommendation rules.
 *
 * Every score adjustment carries a human-readable reason, which is what the
 * UI shows under "Why it may fit". Nothing is asserted that the engine
 * cannot explain, and low-confidence outcomes route to a specialist rather
 * than forcing a recommendation.
 */

interface Scored {
  family: FamilySlug;
  score: number;
  reasons: string[];
  assumptions: string[];
  disqualified: boolean;
}

const AVAILABILITY_RANK: Record<AvailabilityStatus, number> = {
  available: 5,
  limited: 4,
  "specialist-confirmation": 3,
  "sourcing-available": 2,
  "custom-inquiry": 1,
};

/** Which slots are still missing for the current mode. */
export function missingSlots(profile: JobProfile): SlotKey[] {
  const required = coreSlots[profile.mode];
  const missing: SlotKey[] = [];
  for (const slot of required) {
    if (!hasSlot(profile, slot)) missing.push(slot);
  }
  return missing;
}

export function hasSlot(profile: JobProfile, slot: SlotKey): boolean {
  switch (slot) {
    case "application":
      return Boolean(profile.application);
    case "industry":
      return Boolean(profile.industryLabel ?? profile.application);
    case "diameter":
      return typeof profile.diameterInches === "number";
    case "formation":
      return Boolean(profile.formation ?? profile.formationClass?.length);
    case "hardness":
      return Boolean(profile.hardness);
    case "rig":
      return Boolean(profile.rig);
    case "connection":
      return Boolean(profile.connection);
    case "circulation":
      return Boolean(profile.circulation);
    case "depth":
      return typeof profile.depthFeet === "number";
    case "condition":
      return Boolean(profile.conditionPreference);
    case "timeline":
      return Boolean(profile.timeline);
    case "location":
      return Boolean(profile.location);
    case "partNumber":
      return Boolean(profile.partNumber ?? profile.currentTool);
    case "problem":
      return Boolean(profile.problem);
    case "quantity":
      return typeof profile.quantity === "number";
    default:
      return false;
  }
}

function initScores(): Map<FamilySlug, Scored> {
  const map = new Map<FamilySlug, Scored>();
  for (const f of productFamilies) {
    map.set(f.slug, {
      family: f.slug,
      score: 0,
      reasons: [],
      assumptions: [],
      disqualified: false,
    });
  }
  return map;
}

function bump(
  scores: Map<FamilySlug, Scored>,
  family: FamilySlug,
  delta: number,
  reason?: string,
) {
  const entry = scores.get(family);
  if (!entry) return;
  entry.score += delta;
  if (reason && delta > 0 && !entry.reasons.includes(reason))
    entry.reasons.push(reason);
}

function disqualify(
  scores: Map<FamilySlug, Scored>,
  family: FamilySlug,
  reason: string,
) {
  const entry = scores.get(family);
  if (!entry) return;
  entry.disqualified = true;
  entry.assumptions.push(reason);
}

/* ------------------------------------------------------------------ */
/* Scoring                                                             */
/* ------------------------------------------------------------------ */

export function scoreFamilies(
  profile: JobProfile,
  problems: string[],
): Scored[] {
  const scores = initScores();
  const wantsEnlargement = profile.flags.includes("enlarge-existing-bore");

  /* Baseline: accessories and custom sit below product families unless
     something specifically calls for them. */
  bump(scores, "drilling-accessories", -4);
  bump(scores, "custom-tools", -3);

  /* --- application fit --------------------------------------------- */
  if (profile.application) {
    for (const family of productFamilies) {
      if (family.typicalApplications.includes(profile.application)) {
        bump(
          scores,
          family.slug,
          3,
          `Commonly specified for ${profile.application.replace(/-/g, " ")} work`,
        );
      }
    }
  }

  /* --- diameter fit ------------------------------------------------- */
  if (typeof profile.diameterInches === "number") {
    const d = profile.diameterInches;
    for (const family of productFamilies) {
      const [min, max] = family.typicalDiameterRange;
      if (d >= min && d <= max) {
        bump(
          scores,
          family.slug,
          2,
          `${formatInches(d)} falls inside the range typically quoted in this family`,
        );
      } else if (family.slug !== "custom-tools") {
        disqualify(
          scores,
          family.slug,
          `${formatInches(d)} sits outside the range typically quoted for ${family.shortName.toLowerCase()} tooling`,
        );
      }
    }
    if (d >= 20) {
      bump(
        scores,
        "hole-openers",
        3,
        "Large finished diameters are frequently reached by opening a pilot hole rather than drilling from surface",
      );
      bump(scores, "custom-tools", 2);
    }
  }

  /* --- formation fit ------------------------------------------------- */
  const classes = profile.formationClass ?? [];
  for (const family of productFamilies) {
    const overlap = family.formationFit.filter((f) => classes.includes(f));
    if (overlap.length) {
      bump(
        scores,
        family.slug,
        overlap.length * 2,
        `Formation signals (${overlap.join(", ")}) sit inside this family's usual working range`,
      );
    }
  }

  if (classes.includes("hard") || classes.includes("very-hard")) {
    bump(
      scores,
      "tricone-bits",
      3,
      "Insert roller cone tooling is a standard answer in hard rock",
    );
    bump(
      scores,
      "hammer-bits",
      3,
      "Down-the-hole percussion is efficient in hard, competent rock when air is available",
    );
    bump(scores, "drag-bits", -8);
  }

  if (profile.abrasive) {
    bump(
      scores,
      "tricone-bits",
      2,
      "Carbide inserts and reinforced gauge protection address abrasion directly",
    );
    bump(
      scores,
      "hammer-bits",
      2,
      "Carbide grade and gauge button layout can be selected for abrasive ground",
    );
    bump(scores, "pdc-bits", -3);
  }

  if (classes.includes("soft") || classes.includes("unconsolidated")) {
    bump(
      scores,
      "drag-bits",
      4,
      "Blade tooling is the usual first choice in soft, unconsolidated ground",
    );
    bump(
      scores,
      "tricone-bits",
      2,
      "Mill tooth roller cone covers soft ground where blade tooling is marginal",
    );
    bump(scores, "hammer-bits", -4);
  }

  if (classes.includes("interbedded") || classes.includes("unconsolidated")) {
    bump(
      scores,
      "tricone-bits",
      2,
      "Roller cone tooling tolerates formation changes better than fixed cutter designs",
    );
    bump(scores, "pdc-bits", -4);
  }

  if (classes.includes("medium") && !classes.includes("interbedded")) {
    bump(
      scores,
      "pdc-bits",
      2,
      "Consistent medium formations are where fixed cutter tooling tends to earn its cost",
    );
  }

  /* --- circulation --------------------------------------------------- */
  switch (profile.circulation) {
    case "air":
    case "air-mist":
    case "foam":
      bump(
        scores,
        "hammer-bits",
        3,
        "Air circulation is a prerequisite for down-the-hole percussion",
      );
      bump(
        scores,
        "tricone-bits",
        1,
        "Air-package roller cone bearings are available for dry circulation",
      );
      break;
    case "mud":
      bump(
        scores,
        "tricone-bits",
        2,
        "Mud circulation supports sealed and open bearing roller cone packages",
      );
      bump(scores, "pdc-bits", 2, "Fluid hydraulics support fixed cutter cleaning");
      bump(scores, "hammer-bits", -6);
      break;
    case "reverse-circulation":
      bump(
        scores,
        "reverse-circulation-bits",
        6,
        "Reverse circulation was specified, which points directly at face-sampling tooling",
      );
      break;
    case "flooded-reverse":
      bump(scores, "tricone-bits", 2);
      bump(scores, "drag-bits", 2);
      break;
    default:
      break;
  }

  /* --- explicit intents ------------------------------------------------ */
  // Opening tooling only belongs in the conversation when there is an existing
  // bore to enlarge, or the finished size is beyond a practical single pass.
  if (!wantsEnlargement && (profile.diameterInches ?? 0) < 20) {
    bump(scores, "hole-openers", -5);
    bump(scores, "reamers-and-backreamers", -3);
  }

  if (wantsEnlargement) {
    bump(
      scores,
      "hole-openers",
      8,
      "You described enlarging an existing bore, which is what hole openers are built for",
    );
    bump(
      scores,
      "reamers-and-backreamers",
      5,
      "Reaming on the pull is the alternative approach to enlarging an existing bore",
    );
    bump(scores, "pdc-bits", -6);
    bump(scores, "drag-bits", -4);
  }

  if (profile.application === "horizontal-directional-drilling") {
    bump(
      scores,
      "reamers-and-backreamers",
      5,
      "HDD enlargement is normally handled on the pullback",
    );
    bump(scores, "hammer-bits", -3);
  }

  if (profile.application === "mineral-exploration") {
    bump(
      scores,
      "reverse-circulation-bits",
      3,
      "Sample-driven programs frequently run reverse circulation tooling",
    );
  }

  if (profile.mode === "custom-solution") {
    bump(
      scores,
      "custom-tools",
      9,
      "You described a requirement outside standard catalog configurations",
    );
  }

  /* --- diagnosis-driven adjustments -------------------------------------- */
  for (const problem of problems) {
    switch (problem) {
      case "gauge-wear":
        bump(
          scores,
          "tricone-bits",
          2,
          "Gauge loss usually points at gauge protection and carbide grade rather than the whole tool type",
        );
        bump(
          scores,
          "stabilizers",
          4,
          "Worn or undersized stabilization is a frequent contributor to gauge loss",
        );
        break;
      case "tooth-loss":
        bump(
          scores,
          "tricone-bits",
          3,
          "Impact damage in mixed ground is commonly addressed by moving to a more impact-tolerant cutting structure",
        );
        bump(scores, "pdc-bits", -5);
        break;
      case "short-life":
        bump(
          scores,
          "tricone-bits",
          2,
          "Short life in abrasive ground is usually a cutting-structure and gauge conversation",
        );
        bump(scores, "hammer-bits", 1);
        break;
      case "vibration":
        bump(
          scores,
          "stabilizers",
          5,
          "Vibration and stick-slip are frequently assembly and stabilization problems, not bit problems",
        );
        break;
      case "bearing":
        bump(
          scores,
          "tricone-bits",
          2,
          "Bearing failures point at seal type, cooling method and parameters — a different bearing package may be the answer",
        );
        break;
      case "balling":
        bump(
          scores,
          "drag-bits",
          2,
          "Balling in sticky ground is usually a hydraulics and blade-pattern question",
        );
        break;
      case "deviation":
        bump(
          scores,
          "stabilizers",
          5,
          "Deviation control starts with the bottom-hole assembly rather than the bit",
        );
        break;
      case "slow-penetration":
        bump(scores, "pdc-bits", 2);
        bump(scores, "hammer-bits", 2);
        break;
      default:
        break;
    }
  }

  return Array.from(scores.values());
}

/* ------------------------------------------------------------------ */
/* Recommendation assembly                                             */
/* ------------------------------------------------------------------ */

function pickExamples(catalog: Product[], profile: JobProfile, family: FamilySlug) {
  const inFamily = catalog.filter((p) => p.family === family);
  const d = profile.diameterInches;
  const sized = d
    ? inFamily.filter((p) => d >= p.diameter.min && d <= p.diameter.max)
    : inFamily;
  const pool = sized.length ? sized : inFamily;

  const classes = profile.formationClass ?? [];
  const ranked = [...pool].sort((a, b) => {
    const aFit = a.formation.filter((f) => classes.includes(f)).length;
    const bFit = b.formation.filter((f) => classes.includes(f)).length;
    if (aFit !== bFit) return bFit - aFit;
    return AVAILABILITY_RANK[b.availability] - AVAILABILITY_RANK[a.availability];
  });
  return ranked.slice(0, 3);
}

function familyAvailability(examples: Product[]): AvailabilityStatus {
  if (!examples.length) return "specialist-confirmation";
  return examples.reduce<AvailabilityStatus>((best, p) => {
    return AVAILABILITY_RANK[p.availability] > AVAILABILITY_RANK[best]
      ? p.availability
      : best;
  }, examples[0].availability);
}

function chooseLabel(
  scored: Scored,
  profile: JobProfile,
  missing: SlotKey[],
  availability: AvailabilityStatus,
  isTop: boolean,
): MatchLabel {
  if (scored.family === "custom-tools") return "custom-solution";
  // A catalog family whose only matching records are build-to-order is a
  // review case, not a "custom solution" — the family itself is standard.
  if (availability === "custom-inquiry") return "specialist-review";
  if (scored.score < 6) return "specialist-review";
  if (missing.length >= 2) return "potential-match";
  if (
    availability === "sourcing-available" ||
    availability === "specialist-confirmation"
  )
    return "inventory-confirmation";
  if (isTop && scored.score >= 11 && missing.length === 0) return "likely-fit";
  return "potential-match";
}

function buildHeadline(family: FamilySlug, profile: JobProfile): string {
  const f = familyBySlug.get(family);
  const size = profile.diameterInches
    ? `${formatInches(profile.diameterInches)} `
    : "";
  if (!f) return "Candidate family";
  switch (family) {
    case "hole-openers":
      return `${size}finished diameter from an existing pilot`;
    case "stabilizers":
      return "Assembly and hole-control review";
    case "custom-tools":
      return "Purpose-built tooling for this requirement";
    case "drilling-accessories":
      return "Supporting hardware for the assembly";
    default:
      return `${size}${f.shortName} tooling`;
  }
}

function suggestedSpecs(
  family: FamilySlug,
  profile: JobProfile,
): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [];
  const f = familyBySlug.get(family);

  rows.push({
    label: "Diameter",
    value: profile.diameterInches
      ? formatInches(profile.diameterInches)
      : "To be confirmed",
  });

  if (family === "hole-openers") {
    rows.push({
      label: "Pilot diameter",
      value: "Required — not yet provided",
    });
  }

  rows.push({
    label: "Cutting structure",
    value: cuttingStructureSuggestion(family, profile),
  });

  if (family === "tricone-bits") {
    rows.push({
      label: "Bearing",
      value:
        profile.circulation === "air" ||
        profile.circulation === "air-mist" ||
        profile.circulation === "foam"
          ? "Air-cooled package indicated by circulation method"
          : "Sealed bearing typical — confirm against parameters",
    });
  }

  if (family === "hammer-bits") {
    rows.push({
      label: "Shank",
      value: "Must match hammer make and series — confirm before ordering",
    });
    rows.push({
      label: "Air package",
      value: "Confirm compressor volume and pressure at working depth",
    });
  }

  rows.push({
    label: "Connection",
    value: profile.connection ?? "Required — not yet provided",
  });

  rows.push({
    label: "Condition",
    value:
      profile.conditionPreference === "open"
        ? "Open to new, rerun or rebuilt"
        : Array.isArray(profile.conditionPreference)
          ? profile.conditionPreference.join(", ")
          : "Not specified",
  });

  if (f) {
    rows.push({
      label: "Also confirm",
      value: f.keySpecFields.slice(0, 3).join(" · "),
    });
  }

  return rows;
}

function cuttingStructureSuggestion(
  family: FamilySlug,
  profile: JobProfile,
): string {
  const classes = profile.formationClass ?? [];
  const hard = classes.includes("hard") || classes.includes("very-hard");
  const soft = classes.includes("soft") || classes.includes("unconsolidated");

  switch (family) {
    case "tricone-bits":
      if (hard || profile.abrasive)
        return "Tungsten carbide insert, conical inserts with reinforced gauge";
      if (soft) return "Steel mill tooth, long tooth for soft ground";
      return "Mill tooth or insert — depends on how firm the interval actually is";
    case "pdc-bits":
      return hard
        ? "Higher blade count with smaller cutters"
        : "Lower blade count with larger cutters for penetration rate";
    case "hammer-bits":
      return profile.abrasive
        ? "Ballistic face with heavy gauge button coverage"
        : "Flat or convex face — confirm against rock condition";
    case "drag-bits":
      return "Carbide-armored blade, pattern selected for stickiness";
    case "hole-openers":
      return hard
        ? "Insert roller cutters"
        : "Fixed carbide blades or mill tooth cutters";
    case "reamers-and-backreamers":
      return soft
        ? "Compaction or mixing style for flowing soils"
        : "Fly cutter or rock reamer by soil profile";
    case "reverse-circulation-bits":
      return "Face-sampling button layout matched to hammer series";
    case "stabilizers":
      return "Spiral integral blade, hardfacing matched to abrasion";
    default:
      return "Defined during specialist review";
  }
}

function availabilityNote(
  availability: AvailabilityStatus,
  verifiedStock: boolean,
): string {
  const label = availabilityLabels[availability];
  if (!verifiedStock) {
    return `${label} — this prototype is not connected to live inventory, so a specialist has to confirm the size and condition you need.`;
  }
  return label;
}

export interface RecommendationContext {
  catalog: Product[];
  verifiedStock: boolean;
  problems: string[];
}

export function buildRecommendations(
  profile: JobProfile,
  ctx: RecommendationContext,
): Recommendation[] {
  const scored = scoreFamilies(profile, ctx.problems)
    .filter((s) => !s.disqualified || s.family === "custom-tools")
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  const missing = missingSlots(profile);
  const top = scored.slice(0, 3);

  // Low-confidence outcome: do not force a product family.
  if (!top.length || top[0].score < 5) {
    return [
      {
        id: "rec-specialist",
        family: "custom-tools",
        familyName: "Specialist review",
        label: "specialist-review",
        headline: "Not enough to narrow this responsibly",
        whyItMayFit: [
          "What you have described so far does not point clearly at one tool family.",
          "Rather than guess, this should go to someone who can ask the right follow-up questions.",
        ],
        assumptions: ["No assumptions made — there is not enough to work from."],
        missingInformation: missing,
        suggestedSpecs: suggestedSpecs("custom-tools", profile),
        availability: "specialist-confirmation",
        availabilityNote: availabilityNote(
          "specialist-confirmation",
          ctx.verifiedStock,
        ),
        exampleProductIds: [],
        score: 0,
      },
    ];
  }

  return top.map((s, index) => {
    const family = familyBySlug.get(s.family);
    const examples = pickExamples(ctx.catalog, profile, s.family);
    const availability = familyAvailability(examples);
    const label = chooseLabel(s, profile, missing, availability, index === 0);

    const assumptions: string[] = [...s.assumptions];
    if (!profile.connection)
      assumptions.push("Connection has not been confirmed and is assumed open.");
    if (!profile.circulation || profile.circulation === "unknown")
      assumptions.push(
        "Circulation method not stated — bearing and hydraulic selection assumes it is still open.",
      );
    if (!profile.rig)
      assumptions.push(
        "Rig capability not stated. Available weight on bit and rotary speed can change this recommendation.",
      );
    if (profile.diameterInches && family) {
      const [min, max] = family.typicalDiameterRange;
      if (profile.diameterInches < min || profile.diameterInches > max) {
        assumptions.push(
          `${formatInches(profile.diameterInches)} is outside the range usually quoted in this family — treated as a special case.`,
        );
      }
    }
    if (ctx.problems.length) {
      assumptions.push(
        `Diagnosis is based on your description only (${ctx.problems
          .map((p) => PROBLEM_LABELS[p] ?? p)
          .join(", ")}). A specialist should review the actual tool.`,
      );
    }

    const reasons = s.reasons.length
      ? s.reasons.slice(0, 4)
      : [
          "Included as a nearby option based on the job description so far.",
        ];

    return {
      id: `rec-${s.family}`,
      family: s.family,
      familyName: family?.name ?? s.family,
      label,
      headline: buildHeadline(s.family, profile),
      whyItMayFit: reasons,
      assumptions: assumptions.slice(0, 4),
      missingInformation: missing,
      suggestedSpecs: suggestedSpecs(s.family, profile),
      availability,
      availabilityNote: availabilityNote(availability, ctx.verifiedStock),
      exampleProductIds: examples.map((p) => p.id),
      score: s.score,
    };
  });
}
