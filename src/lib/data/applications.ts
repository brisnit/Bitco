import type { ApplicationProfile, ApplicationSlug } from "@/lib/types";

/**
 * Application profiles — EDITABLE MOCK CONTENT.
 * Written from general industry practice. Bitco must confirm which markets
 * it actively serves and which claims it wants to stand behind.
 */
export const applications: ApplicationProfile[] = [
  {
    slug: "water-well",
    name: "Water Well Drilling",
    shortName: "Water Well",
    summary:
      "Domestic, agricultural and municipal wells across a wide range of ground — from valley alluvium to hard granitic rock.",
    whatMatters: [
      {
        title: "The formation changes with depth",
        body: "Very few water wells drill one material top to bottom. Overburden, sand and gravel, clay, decomposed rock and competent bedrock can all appear in the same hole. The bit that starts the well is often not the bit that finishes it.",
      },
      {
        title: "Hole cleaning drives penetration",
        body: "Air volume or mud program determines how well cuttings clear the face. A bit that looks slow is sometimes a hole-cleaning problem, not a cutting structure problem.",
      },
      {
        title: "Finished diameter is set by the casing program",
        body: "Casing size, gravel pack and screen selection decide the hole diameter before the bit conversation starts. Bring the casing plan and the bit discussion gets much shorter.",
      },
    ],
    commonConditions: [
      "Alluvial sand, gravel and cobble",
      "Sticky clay layers",
      "Decomposed and weathered granite",
      "Competent granite, basalt and volcanic rock",
      "Interbedded sandstone and shale",
      "Caving and lost-circulation zones",
    ],
    relevantFamilies: [
      "tricone-bits",
      "hammer-bits",
      "drag-bits",
      "hole-openers",
      "stabilizers",
      "drilling-accessories",
    ],
    infoWeNeed: [
      "Finished hole diameter and casing plan",
      "Expected formation by interval, if known",
      "Rig make and available weight on bit",
      "Circulation method — air, mud, or air with foam",
      "Drill pipe connection",
      "Target depth",
    ],
    fieldProblems: [
      {
        problem: "Penetration drops off in the same interval every time",
        discuss:
          "Bring the interval depth, the formation description and what the bit looked like when it came out. Cutting structure, weight on bit and hole cleaning are the usual suspects, in that order.",
      },
      {
        problem: "Bits are coming out under gauge",
        discuss:
          "Abrasive ground wears the gauge row first. Gauge protection, insert grade and stabilizer condition are all worth reviewing together.",
      },
      {
        problem: "Losing time on cobble and boulders",
        discuss:
          "Impact damage in mixed alluvium is a selection problem. Tell us the size and frequency of the cobble and what has failed so far.",
      },
    ],
    relatedTools: [
      "Bit subs and crossovers",
      "Stabilizers sized to the hole",
      "Hole openers for enlarging a pilot",
      "Thread protectors and bit breakers",
    ],
    searchTerms: [
      "water well drill bits",
      "water well tricone",
      "hammer bits for water wells",
    ],
  },
  {
    slug: "oil-and-gas",
    name: "Oil & Gas Drilling",
    shortName: "Oil & Gas",
    summary:
      "Conventional and workover programs where interval planning, connection detail and tool availability all have to line up.",
    whatMatters: [
      {
        title: "The interval, not the well, selects the bit",
        body: "Each hole section has its own formation, its own parameters and its own economics. A recommendation is only useful when it is scoped to a specific interval.",
      },
      {
        title: "Parameters have to be achievable",
        body: "Available weight on bit, rotary speed, flow rate and torque limit what a cutting structure can actually do. Rig capability belongs in the conversation early.",
      },
      {
        title: "Availability is part of the plan",
        body: "A well-matched design that arrives late is a rig-time problem. Lead time and location should be part of the specification discussion, not an afterthought.",
      },
    ],
    commonConditions: [
      "Interbedded sand and shale sequences",
      "Hard stringers within drillable sections",
      "Abrasive sandstone",
      "Unconsolidated surface intervals",
      "Diatomite and other regionally specific formations",
    ],
    relevantFamilies: [
      "tricone-bits",
      "pdc-bits",
      "stabilizers",
      "hole-openers",
      "drilling-accessories",
      "custom-tools",
    ],
    infoWeNeed: [
      "Hole section and diameter",
      "Formation expected in the interval",
      "Available weight on bit and rotary speed",
      "Connection and bottom-hole assembly detail",
      "Mud program and flow rate",
      "Delivery location and required date",
    ],
    fieldProblems: [
      {
        problem: "Short runs and repeated trips",
        discuss:
          "Bring dull grades and run records if you have them. Repeated short runs usually point at a mismatch between cutting structure and either formation or parameters.",
      },
      {
        problem: "Vibration and stick-slip damaging cutters",
        discuss:
          "Assembly design, stabilization and cutter selection all interact here. Bring the assembly layout along with the bit history.",
      },
      {
        problem: "Bearing failures before the cutting structure is spent",
        discuss:
          "Seal type, weight on bit and cooling method are the first things to review. A different bearing package may be the answer.",
      },
    ],
    relatedTools: [
      "Near-bit and string stabilizers",
      "Crossover subs",
      "Hole openers for enlarging casing seats",
      "Custom tooling for legacy connections",
    ],
    searchTerms: ["oilfield drill bits california", "tricone bits bakersfield"],
  },
  {
    slug: "mining",
    name: "Mining",
    shortName: "Mining",
    summary:
      "Production, blasthole, dewatering and ground-support drilling where uptime and consumable cost per foot both matter.",
    whatMatters: [
      {
        title: "Cost per foot beats unit price",
        body: "The cheapest bit is rarely the cheapest hole. Bit life, regrind intervals and the labor cost of changing tooling all belong in the comparison.",
      },
      {
        title: "Abrasion sets the pace",
        body: "Hard, abrasive ore bodies wear gauge and buttons quickly. Carbide grade and gauge protection are where the conversation usually goes.",
      },
      {
        title: "Standardization reduces downtime",
        body: "Fleets running consistent connections and hammer series carry less inventory and lose less time to mismatched tooling.",
      },
    ],
    commonConditions: [
      "Hard, competent ore and host rock",
      "Highly abrasive quartz-rich formations",
      "Fractured and blocky ground",
      "Broken ground near existing workings",
      "High-volume repetitive hole patterns",
    ],
    relevantFamilies: [
      "hammer-bits",
      "tricone-bits",
      "reverse-circulation-bits",
      "drilling-accessories",
      "custom-tools",
    ],
    infoWeNeed: [
      "Hole diameter and pattern depth",
      "Rock type and approximate compressive strength if known",
      "Hammer make and series",
      "Available air volume and pressure",
      "Consumption rate and standing order interest",
      "Delivery location",
    ],
    fieldProblems: [
      {
        problem: "Buttons wearing flat too quickly",
        discuss:
          "Grade selection, feed pressure and flushing all contribute. Photos of a worn face help a specialist a great deal.",
      },
      {
        problem: "Losing gauge and tightening the hole",
        discuss:
          "Gauge button design and regrind discipline are worth reviewing together with hole cleaning.",
      },
      {
        problem: "Inconsistent results across the fleet",
        discuss:
          "Mixed tooling across rigs makes results hard to compare. Standardizing series and connections is often the first fix.",
      },
    ],
    relatedTools: [
      "Hammer shanks and shank adapters",
      "Button regrind support",
      "Bit sub and adapter inventory",
    ],
    searchTerms: ["mining drill bits", "dth hammer bits west coast"],
  },
  {
    slug: "mineral-exploration",
    name: "Mineral Exploration",
    shortName: "Exploration",
    summary:
      "Sample-driven programs where recovery quality and depth accuracy carry as much weight as penetration rate.",
    whatMatters: [
      {
        title: "The sample is the deliverable",
        body: "Contamination and sample loss cost more than a slow interval. Tooling choices should protect recovery first.",
      },
      {
        title: "Assembly compatibility is unforgiving",
        body: "Bit, hammer, sub and rod string have to match. A single mismatch in a remote program can idle a rig for days.",
      },
      {
        title: "Remote logistics change the answer",
        body: "What is available and shippable to the program matters as much as the ideal specification.",
      },
    ],
    commonConditions: [
      "Variable overburden over bedrock",
      "Highly abrasive quartz and silicified zones",
      "Broken and fractured intervals",
      "Wet zones that compromise dry sampling",
      "Remote sites with long resupply cycles",
    ],
    relevantFamilies: [
      "reverse-circulation-bits",
      "hammer-bits",
      "pdc-bits",
      "drilling-accessories",
      "custom-tools",
    ],
    infoWeNeed: [
      "Hole diameter and sampling method",
      "Hammer and sub series in use",
      "Target depth and expected ground",
      "Rod string and connection",
      "Program duration and consumption estimate",
      "Shipping destination and access constraints",
    ],
    fieldProblems: [
      {
        problem: "Sample contamination from the annulus",
        discuss:
          "Face design, seal condition and assembly wear all contribute. Bring the assembly detail with the bit.",
      },
      {
        problem: "Recovery drops in wet ground",
        discuss:
          "Water inflow changes what the tooling can do. Booster capacity and face configuration are worth reviewing.",
      },
      {
        problem: "Short bit life in silicified zones",
        discuss:
          "Carbide grade and gauge design are the first levers. Photos of the worn face help narrow it quickly.",
      },
    ],
    relatedTools: [
      "RC hammers and subs",
      "Rod adapters and crossovers",
      "Spare shanks for remote programs",
    ],
    searchTerms: ["reverse circulation bits", "exploration drilling tools"],
  },
  {
    slug: "construction",
    name: "Construction & Foundation",
    shortName: "Construction",
    summary:
      "Caissons, piers, anchors, shoring and utility work where hole diameter and site constraints often lead the design.",
    whatMatters: [
      {
        title: "Diameter is set by the structure",
        body: "Foundation drilling starts from an engineered hole size. The tooling has to hit that number, not a nearby catalog size.",
      },
      {
        title: "Urban sites limit the rig",
        body: "Access, headroom, noise and spoil handling all narrow the equipment available, which narrows the tooling.",
      },
      {
        title: "Mixed and unpredictable ground is normal",
        body: "Fill, rubble, old foundations and buried obstructions are common. Tooling should tolerate surprises.",
      },
    ],
    commonConditions: [
      "Engineered fill and construction debris",
      "Cobble and boulder zones",
      "Weathered rock over competent bedrock",
      "Shallow groundwater",
      "Restricted-access urban sites",
    ],
    relevantFamilies: [
      "tricone-bits",
      "drag-bits",
      "hole-openers",
      "hammer-bits",
      "custom-tools",
      "drilling-accessories",
    ],
    infoWeNeed: [
      "Required finished diameter and depth",
      "Rig type and available torque and crowd",
      "Ground conditions from the geotechnical report",
      "Connection or drive system",
      "Site access constraints",
      "Schedule and delivery location",
    ],
    fieldProblems: [
      {
        problem: "Hitting unexpected obstructions",
        discuss:
          "Tell us what you hit and what failed. Tooling changes and a different approach to the obstruction are both on the table.",
      },
      {
        problem: "Hole diameter drifting under gauge",
        discuss:
          "Gauge protection and stabilization in mixed ground are worth reviewing together.",
      },
      {
        problem: "Nothing standard fits the required diameter",
        discuss:
          "This is a common custom-tool conversation. Bring the drawing and the rig specification.",
      },
    ],
    relatedTools: [
      "Hole openers for staged enlargement",
      "Custom subs and drive adapters",
      "Stabilizers for hole control",
    ],
    searchTerms: ["foundation drilling tools", "caisson drilling bits"],
  },
  {
    slug: "horizontal-directional-drilling",
    name: "Horizontal Directional Drilling",
    shortName: "HDD",
    summary:
      "Utility and pipeline installations where the pilot bore, the reaming plan and the mud program have to work as one system.",
    whatMatters: [
      {
        title: "Soil profile drives the reamer choice",
        body: "Rock, sand, mixed soil and clay each want a different reaming approach. One tool rarely covers a whole bore.",
      },
      {
        title: "Pullback capacity is the hard limit",
        body: "Rig pullback and torque determine how aggressive the plan can be and how many passes are realistic.",
      },
      {
        title: "The mud program is part of the tooling decision",
        body: "Flow, viscosity and cuttings transport decide whether a reamer performs or packs off.",
      },
    ],
    commonConditions: [
      "Sand and flowing soils",
      "Sticky clay",
      "Mixed ground and cobble",
      "Solid rock crossings",
      "Long crossings with limited entry and exit space",
    ],
    relevantFamilies: [
      "reamers-and-backreamers",
      "drag-bits",
      "hole-openers",
      "drilling-accessories",
      "custom-tools",
    ],
    infoWeNeed: [
      "Pilot bore diameter and finished bore diameter",
      "Product size and material being installed",
      "Soil profile along the bore",
      "Rig pullback and torque rating",
      "Rod connection and size",
      "Crossing length and schedule",
    ],
    fieldProblems: [
      {
        problem: "Reamer packing off in clay",
        discuss:
          "Cutter style, mud program and pass planning all contribute. Bring soil detail and the current tool.",
      },
      {
        problem: "Insufficient pullback for the planned pass",
        discuss:
          "Staged enlargement or a different reamer style may be a better fit than more horsepower.",
      },
      {
        problem: "Rock crossing wearing tooling quickly",
        discuss:
          "Cutter selection and rotation rate matter. Tell us the rock type and what has been tried.",
      },
    ],
    relatedTools: [
      "Swivels and pulling eyes",
      "Rod adapters and subs",
      "Compaction and mixing reamers",
    ],
    searchTerms: ["hdd reamers", "directional drilling tooling"],
  },
  {
    slug: "geothermal",
    name: "Geothermal",
    shortName: "Geothermal",
    summary:
      "Closed-loop and deeper geothermal programs where repetitive hole quality and consistent tooling economics matter.",
    whatMatters: [
      {
        title: "Repeatability is the objective",
        body: "Loop fields are many similar holes. Small differences in bit life and trip time multiply quickly across a project.",
      },
      {
        title: "Hole quality affects the loop installation",
        body: "A straight, in-gauge hole makes grouting and loop insertion far less troublesome.",
      },
      {
        title: "Temperature and depth change the assembly",
        body: "Deeper and hotter programs put different demands on seals, bearings and materials than shallow loop work.",
      },
    ],
    commonConditions: [
      "Overburden over competent bedrock",
      "Hard granitic and volcanic rock",
      "Water-bearing fracture zones",
      "Elevated downhole temperature in deeper programs",
    ],
    relevantFamilies: [
      "hammer-bits",
      "tricone-bits",
      "pdc-bits",
      "stabilizers",
      "drilling-accessories",
    ],
    infoWeNeed: [
      "Hole diameter and depth per bore",
      "Number of bores in the project",
      "Formation profile",
      "Rig and hammer configuration",
      "Air or mud circulation detail",
      "Project schedule and delivery point",
    ],
    fieldProblems: [
      {
        problem: "Inconsistent bit life across a loop field",
        discuss:
          "Ground variation and operating parameters both play a part. Run records across bores make this much easier to diagnose.",
      },
      {
        problem: "Loop insertion trouble on finished holes",
        discuss:
          "Hole straightness and gauge are usually the cause. Stabilization and bit selection are worth reviewing.",
      },
    ],
    relatedTools: [
      "Hammer bits and shanks",
      "Stabilizers for straight-hole control",
      "Subs and adapters",
    ],
    searchTerms: ["geothermal drill bits", "loop field drilling tools"],
  },
  {
    slug: "environmental-monitoring",
    name: "Environmental & Groundwater Monitoring",
    shortName: "Environmental",
    summary:
      "Monitoring wells, remediation borings and site characterization where sample integrity and small-diameter tooling lead.",
    whatMatters: [
      {
        title: "Cross-contamination is the risk to manage",
        body: "Tooling and method choices are often driven by regulatory requirements as much as by ground conditions.",
      },
      {
        title: "Small diameters and shallow depths",
        body: "Much of this work sits in sizes that larger production catalogs skip over. Availability in small sizes matters.",
      },
      {
        title: "Access is frequently restricted",
        body: "Limited-access rigs, indoor work and sensitive sites all constrain the tooling that can be used.",
      },
    ],
    commonConditions: [
      "Shallow unconsolidated soils",
      "Fill and disturbed ground",
      "Shallow groundwater",
      "Contaminated media requiring careful handling",
      "Restricted-access and low-headroom sites",
    ],
    relevantFamilies: [
      "drag-bits",
      "tricone-bits",
      "drilling-accessories",
      "custom-tools",
      "reamers-and-backreamers",
    ],
    infoWeNeed: [
      "Boring diameter and depth",
      "Drilling method — auger, sonic, rotary or direct push",
      "Soil profile",
      "Rig and drive system",
      "Connection or drive adapter",
      "Site access constraints and schedule",
    ],
    fieldProblems: [
      {
        problem: "Refusal on shallow obstructions",
        discuss:
          "Tell us the depth and what the rig is doing at refusal. Tooling or method changes may both be options.",
      },
      {
        problem: "Nonstandard adapters between rig and tooling",
        discuss:
          "Drive adapters are a frequent custom item. Bring measurements or the existing part.",
      },
    ],
    relatedTools: [
      "Small-diameter drag bits",
      "Drive adapters and subs",
      "Thread protectors",
    ],
    searchTerms: ["monitoring well drilling tools", "environmental drill bits"],
  },
];

export const applicationBySlug = new Map<ApplicationSlug, ApplicationProfile>(
  applications.map((a) => [a.slug, a]),
);

export function getApplication(slug: string): ApplicationProfile | undefined {
  return applicationBySlug.get(slug as ApplicationSlug);
}

export function applicationName(slug: ApplicationSlug): string {
  return applicationBySlug.get(slug)?.name ?? slug;
}
