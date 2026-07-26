import type {
  AvailabilityStatus,
  BearingType,
  CirculationMethod,
  Condition,
  CuttingStructure,
  FormationClass,
  MatchLabel,
  SlotKey,
} from "@/lib/types";

export const formationLabels: Record<FormationClass, string> = {
  soft: "Soft",
  medium: "Medium",
  hard: "Hard",
  "very-hard": "Very hard",
  abrasive: "Abrasive",
  unconsolidated: "Unconsolidated",
  interbedded: "Interbedded",
};

export const cuttingStructureLabels: Record<CuttingStructure, string> = {
  "mill-tooth": "Mill tooth",
  tci: "Tungsten carbide insert",
  "pdc-cutter": "PDC cutter",
  "carbide-insert": "Brazed carbide",
  "hardfaced-blade": "Hardfaced blade",
  button: "Percussion button",
  "diamond-impregnated": "Diamond impregnated",
};

export const bearingLabels: Record<BearingType, string> = {
  "sealed-journal": "Sealed journal",
  "sealed-roller": "Sealed roller",
  "open-roller": "Open roller",
  "air-cooled": "Air cooled",
  "not-applicable": "Not applicable",
};

export const conditionLabels: Record<Condition, string> = {
  new: "New",
  rerun: "Rerun",
  rebuilt: "Rebuilt",
  retipped: "Retipped",
  used: "Used",
};

export const circulationLabels: Record<CirculationMethod, string> = {
  mud: "Mud / fluid",
  air: "Air",
  "air-mist": "Air mist",
  foam: "Foam",
  "reverse-circulation": "Reverse circulation",
  "flooded-reverse": "Flooded reverse",
  unknown: "Not specified",
};

/**
 * Availability wording is deliberately non-committal. Nothing here claims a
 * verified stock position — only a live InventoryProvider can do that.
 */
export const availabilityLabels: Record<AvailabilityStatus, string> = {
  available: "Available",
  limited: "Limited availability",
  "specialist-confirmation": "Specialist confirmation",
  "sourcing-available": "Sourcing available",
  "custom-inquiry": "Custom inquiry",
};

export const availabilityDescriptions: Record<AvailabilityStatus, string> = {
  available:
    "Commonly stocked in this family. Exact size and condition still require confirmation.",
  limited:
    "Not all sizes or conditions are carried continuously. Confirm before planning around it.",
  "specialist-confirmation":
    "Configuration depends on details a specialist needs to review before availability can be stated.",
  "sourcing-available":
    "Typically obtained through Bitco's supply network. Lead time confirmed per request.",
  "custom-inquiry":
    "Built or configured to the requirement. Scope, price and lead time set during review.",
};

/** Neutral tone tokens — availability is never communicated by color alone. */
export const availabilityTone: Record<
  AvailabilityStatus,
  "positive" | "caution" | "neutral" | "info"
> = {
  available: "positive",
  limited: "caution",
  "specialist-confirmation": "info",
  "sourcing-available": "neutral",
  "custom-inquiry": "neutral",
};

export const matchLabelText: Record<MatchLabel, string> = {
  "potential-match": "Potential match",
  "likely-fit": "Likely fit",
  "specialist-review": "Specialist review recommended",
  "inventory-confirmation": "Inventory confirmation required",
  "custom-solution": "Custom solution may be appropriate",
};

export const matchLabelHelp: Record<MatchLabel, string> = {
  "potential-match":
    "Worth considering based on what you have described so far. More detail will sharpen it.",
  "likely-fit":
    "Consistent with the job as described. Still requires specialist confirmation before purchase.",
  "specialist-review":
    "There is enough uncertainty here that a person should look at it rather than a rules engine.",
  "inventory-confirmation":
    "The family fits, but availability in your size and condition has to be checked.",
  "custom-solution":
    "The requirement falls outside standard catalog configurations.",
};

export const slotLabels: Record<SlotKey, string> = {
  application: "Type of drilling",
  industry: "Industry",
  diameter: "Hole diameter",
  formation: "Formation",
  hardness: "Formation hardness",
  rig: "Rig or drive system",
  connection: "Connection or thread",
  circulation: "Circulation method",
  depth: "Target depth",
  condition: "New, rerun or rebuilt",
  timeline: "Timeline",
  location: "Delivery location",
  partNumber: "Current part number",
  problem: "Problem observed",
  quantity: "Quantity",
};
