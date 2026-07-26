import type { FamilySlug, ProductFamily } from "@/lib/types";

/**
 * Product taxonomy — EDITABLE MOCK CONTENT.
 * Families and descriptions are drawn from general drilling-industry
 * terminology. Bitco must confirm which families it actually stocks,
 * in which sizes, before this taxonomy goes live.
 */
export const productFamilies: ProductFamily[] = [
  {
    slug: "tricone-bits",
    name: "Tricone Bits",
    shortName: "Tricone",
    summary:
      "Three-cone roller bits for a wide range of formations. Mill tooth for softer ground, tungsten carbide insert for harder and more abrasive rock.",
    longDescription:
      "Tricone bits remain the workhorse across water well, mining, construction and oil and gas drilling because the cutting structure and bearing package can be matched closely to the formation. Tooth height, tooth count, insert shape and journal design all change how the bit breaks rock and how long it holds gauge. Selecting one well means knowing the formation, the weight you can put on the bit, the rotary speed available and how the hole is being cleaned.",
    typicalApplications: [
      "water-well",
      "oil-and-gas",
      "mining",
      "construction",
      "geothermal",
    ],
    keySpecFields: [
      "Diameter",
      "IADC-style classification",
      "Cutting structure",
      "Bearing and seal",
      "Connection",
      "Nozzle or center jet",
    ],
    strengths: [
      "Broad formation coverage from soft clays to hard abrasive rock",
      "Wide size availability across common hole programs",
      "Rebuild and rerun options can extend program economics",
    ],
    watchOuts: [
      "Bearing life is sensitive to weight on bit and rotary speed",
      "Air-cooled and mud-lubricated packages are not interchangeable",
      "Gauge protection matters more as abrasion increases",
    ],
    typicalDiameterRange: [3.875, 26],
    formationFit: ["soft", "medium", "hard", "very-hard", "abrasive"],
    art: "tricone",
  },
  {
    slug: "pdc-bits",
    name: "PDC Bits",
    shortName: "PDC",
    summary:
      "Fixed-cutter bits using polycrystalline diamond compact cutters. Strong candidates for consistent, non-abrasive formations where footage per bit and rate of penetration matter.",
    longDescription:
      "PDC bits shear rock rather than crush it, so they can deliver long bit runs and high penetration rates in the right ground. They reward consistent parameters and clean hole conditions, and they are less forgiving than roller cone bits when the formation is interbedded, cobbly or full of hard stringers. Blade count, cutter size, back rake and hydraulic layout are the levers that decide whether a PDC is the right call for a given interval.",
    typicalApplications: [
      "oil-and-gas",
      "geothermal",
      "mineral-exploration",
      "water-well",
    ],
    keySpecFields: [
      "Diameter",
      "Blade count",
      "Cutter size",
      "Body type (matrix or steel)",
      "Connection",
      "Nozzle configuration",
    ],
    strengths: [
      "Long runs in consistent, drillable formations",
      "No moving bearing components to fail downhole",
      "Repairable cutting structure in many cases",
    ],
    watchOuts: [
      "Impact damage risk in cobble, chert or hard stringers",
      "Sensitive to vibration and stick-slip",
      "Selection depends heavily on interval detail, not just hole size",
    ],
    typicalDiameterRange: [3.75, 17.5],
    formationFit: ["soft", "medium", "hard", "interbedded"],
    art: "pdc",
  },
  {
    slug: "drag-bits",
    name: "Drag Bits",
    shortName: "Drag",
    summary:
      "Blade-style bits for soft, unconsolidated ground — clay, sand, gravel-free overburden and shallow water well work.",
    longDescription:
      "Drag bits cut with hardfaced or carbide-armored blades and are typically the fastest and least expensive way through soft ground. Step, chevron and four-way patterns each handle sticky versus flowing formations differently. They are not a rock bit: once the ground firms up or cobble appears, blade damage and hole deviation become the limiting factors.",
    typicalApplications: [
      "water-well",
      "environmental-monitoring",
      "construction",
      "horizontal-directional-drilling",
    ],
    keySpecFields: [
      "Diameter",
      "Blade pattern",
      "Carbide armoring",
      "Connection",
      "Fluid course",
    ],
    strengths: [
      "Fast penetration in clay, silt and sand",
      "Simple, economical, easy to redress in many cases",
      "Good fit for shallow monitoring and auger-assisted programs",
    ],
    watchOuts: [
      "Blade damage in gravel, cobble or cemented layers",
      "Balling risk in sticky clays without adequate fluid",
      "Limited gauge holding in mixed ground",
    ],
    typicalDiameterRange: [3, 17.5],
    formationFit: ["soft", "unconsolidated"],
    art: "drag",
  },
  {
    slug: "hammer-bits",
    name: "Hammer Bits",
    shortName: "Hammer",
    summary:
      "Down-the-hole percussion bits driven by air. Button faces in flat, convex and concave profiles for hard rock, straight holes and fast production.",
    longDescription:
      "DTH hammer drilling puts the percussion energy directly behind the bit, which makes it efficient in hard, competent rock and good at holding a straight hole. The bit must match the hammer shank, and the face profile, button shape and flushing layout should match the rock and the hole-cleaning air available. Compressor capacity is usually the first constraint worth discussing.",
    typicalApplications: [
      "water-well",
      "mining",
      "construction",
      "geothermal",
      "mineral-exploration",
    ],
    keySpecFields: [
      "Diameter",
      "Shank / hammer series",
      "Face profile",
      "Button shape and count",
      "Flushing holes",
      "Gauge protection",
    ],
    strengths: [
      "Strong performance in hard, competent rock",
      "Straight-hole tendency compared with rotary methods",
      "Regrindable buttons extend serviceable life",
    ],
    watchOuts: [
      "Requires adequate air volume and pressure at depth",
      "Shank must match the hammer make and series exactly",
      "Water inflow and mud can choke percussion efficiency",
    ],
    typicalDiameterRange: [3.5, 24],
    formationFit: ["hard", "very-hard", "abrasive"],
    art: "hammer",
  },
  {
    slug: "reverse-circulation-bits",
    name: "Reverse Circulation Bits",
    shortName: "RC",
    summary:
      "Face-sampling bits that return cuttings up the inner tube for clean, depth-accurate sample recovery in exploration drilling.",
    longDescription:
      "Reverse circulation tooling is chosen when sample integrity is the point of the hole. The bit face and inner-tube geometry are designed to capture cuttings at the face and move them up the center string with minimal contamination from the annulus. Matching the bit to the hammer, sub and rod string is essential, and sample quality depends as much on the whole assembly as on the bit itself.",
    typicalApplications: ["mineral-exploration", "mining", "water-well"],
    keySpecFields: [
      "Diameter",
      "Hammer / sub series",
      "Face design",
      "Sample port configuration",
      "Button grade",
    ],
    strengths: [
      "Clean, depth-referenced sample recovery",
      "Productive in dry and dusty ground where sample loss is a concern",
      "Works with established exploration rig configurations",
    ],
    watchOuts: [
      "Assembly compatibility is unforgiving — bit, hammer and sub must match",
      "Wet or caving ground can compromise sample quality",
      "Not a substitute for core when structural detail is required",
    ],
    typicalDiameterRange: [3.5, 8],
    formationFit: ["medium", "hard", "very-hard", "abrasive"],
    art: "rc",
  },
  {
    slug: "hole-openers",
    name: "Hole Openers",
    shortName: "Hole Opener",
    summary:
      "Tools that enlarge an existing pilot hole to a larger finished diameter, with cutters mounted on a body sized to the pilot.",
    longDescription:
      "A hole opener follows a pilot hole and cuts the annulus out to the finished diameter. Because the pilot carries the steering and the opener carries the cutting load, three numbers matter before anything else: the pilot diameter, the finished diameter and the connection. Cutter arrangement and bearing package are then selected for the formation and the torque available at the surface.",
    typicalApplications: [
      "water-well",
      "construction",
      "horizontal-directional-drilling",
      "oil-and-gas",
      "geothermal",
    ],
    keySpecFields: [
      "Pilot diameter",
      "Finished diameter",
      "Cutter type",
      "Bearing package",
      "Connection",
      "Body style",
    ],
    strengths: [
      "Opens large diameters without drilling them from surface",
      "Cutter packages can be matched to formation",
      "Often rebuildable — cutters and arms are serviceable items",
    ],
    watchOuts: [
      "Pilot size and finished size must both be confirmed",
      "Torque and pull requirements rise quickly with diameter",
      "Not interchangeable with a drill bit of the same nominal size",
    ],
    typicalDiameterRange: [8, 48],
    formationFit: ["soft", "medium", "hard", "abrasive"],
    art: "hole-opener",
  },
  {
    slug: "stabilizers",
    name: "Stabilizers",
    shortName: "Stabilizer",
    summary:
      "Bottom-hole assembly components that control hole direction, protect gauge and reduce vibration.",
    longDescription:
      "Stabilizers sit in the assembly to keep the hole straight, hold gauge and limit the lateral movement that shortens bit life. Blade style — spiral, straight, integral or sleeve — is chosen with the formation and the assembly design in mind. Getting stabilizer placement wrong is a common and expensive cause of deviation and premature bit wear.",
    typicalApplications: [
      "oil-and-gas",
      "water-well",
      "geothermal",
      "mining",
      "construction",
    ],
    keySpecFields: [
      "Blade OD",
      "Body OD",
      "Blade style",
      "Hardfacing",
      "Connection",
      "Overall length",
    ],
    strengths: [
      "Improves hole quality and directional control",
      "Reduces vibration-driven cutting structure damage",
      "Serviceable — hardfacing and sleeves can often be renewed",
    ],
    watchOuts: [
      "Undersized blades stop doing their job as the hole wears",
      "Placement in the assembly matters as much as the part itself",
      "Hardfacing choice should match formation abrasiveness",
    ],
    typicalDiameterRange: [4.75, 26],
    formationFit: ["soft", "medium", "hard", "abrasive"],
    art: "stabilizer",
  },
  {
    slug: "reamers-and-backreamers",
    name: "Reamers & Backreamers",
    shortName: "Reamer",
    summary:
      "Tools that condition or enlarge a bore on the pull, used heavily in horizontal directional drilling and utility installation.",
    longDescription:
      "In HDD work the pilot bore is rarely the finished bore. Fly cutters, barrel reamers, compaction reamers and mixing reamers each handle different ground: rock, sand, mixed soils and clay all behave differently on the pullback. Selecting one is a conversation about soil type, product diameter, rig pullback capacity, mud program and how many passes are planned.",
    typicalApplications: [
      "horizontal-directional-drilling",
      "construction",
      "environmental-monitoring",
    ],
    keySpecFields: [
      "Reamer OD",
      "Reamer style",
      "Connection",
      "Cutter or blade type",
      "Swivel and pulling eye",
      "Port configuration",
    ],
    strengths: [
      "Matches the enlargement method to the soil profile",
      "Cutter and blade packages can be replaced or renewed",
      "Supports staged enlargement on larger installations",
    ],
    watchOuts: [
      "Rig pullback and torque capacity set the practical ceiling",
      "Mud program is part of the tool selection, not an afterthought",
      "Soil transitions mid-bore change what the right tool is",
    ],
    typicalDiameterRange: [6, 48],
    formationFit: ["soft", "medium", "unconsolidated", "interbedded"],
    art: "reamer",
  },
  {
    slug: "custom-tools",
    name: "Custom Tools",
    shortName: "Custom",
    summary:
      "Purpose-built downhole tooling for unusual diameters, connections, formations or field constraints the catalog does not cover.",
    longDescription:
      "Some jobs do not have a catalog answer. Odd finished diameters, legacy connections, uncommon rig configurations, tight clearance requirements and one-off remediation work all come up. These start as a conversation about what the tool has to do downhole and what the rig can actually deliver, and end with a drawing, a scope and a lead time.",
    typicalApplications: [
      "construction",
      "environmental-monitoring",
      "mining",
      "oil-and-gas",
      "water-well",
    ],
    keySpecFields: [
      "Required OD and ID",
      "Connection and thread form",
      "Torque and pull requirements",
      "Formation and depth",
      "Material and hardfacing",
      "Delivery date",
    ],
    strengths: [
      "Fits the job rather than the nearest catalog size",
      "Legacy and non-standard connections can be accommodated",
      "Field constraints get designed in from the start",
    ],
    watchOuts: [
      "Lead time depends on scope, material and machine availability",
      "Field measurements should be verified before fabrication",
      "Every custom tool requires specialist review — no exceptions",
    ],
    typicalDiameterRange: [2, 60],
    formationFit: [
      "soft",
      "medium",
      "hard",
      "very-hard",
      "abrasive",
      "unconsolidated",
      "interbedded",
    ],
    art: "custom",
  },
  {
    slug: "drilling-accessories",
    name: "Drilling Accessories",
    shortName: "Accessories",
    summary:
      "The supporting hardware that keeps a bit program running — subs, adapters, thread protectors, breakout support and consumables.",
    longDescription:
      "The bit is rarely the only thing holding up a job. Crossover subs, lifting bails, thread protectors, bit breakers and rod handling accessories are the items that stop a rig when they are missing. Getting the connection callout right the first time is the whole game here.",
    typicalApplications: [
      "water-well",
      "oil-and-gas",
      "mining",
      "construction",
      "horizontal-directional-drilling",
      "geothermal",
      "environmental-monitoring",
      "mineral-exploration",
    ],
    keySpecFields: [
      "Connection (box and pin)",
      "OD and length",
      "Material grade",
      "Torque rating",
      "Compatible tool series",
    ],
    strengths: [
      "Keeps crews from improvising connections in the field",
      "Common items are frequently available quickly",
      "Simple to specify once thread details are confirmed",
    ],
    watchOuts: [
      "Thread form must be confirmed, not assumed from nominal size",
      "Mixed-vintage strings often carry more than one connection",
      "Torque ratings vary by material and heat treatment",
    ],
    typicalDiameterRange: [1.5, 30],
    formationFit: ["soft", "medium", "hard"],
    art: "accessory",
  },
];

export const familyBySlug = new Map<FamilySlug, ProductFamily>(
  productFamilies.map((f) => [f.slug, f]),
);

export function getFamily(slug: string): ProductFamily | undefined {
  return familyBySlug.get(slug as FamilySlug);
}

export function familyName(slug: FamilySlug): string {
  return familyBySlug.get(slug)?.name ?? slug;
}
