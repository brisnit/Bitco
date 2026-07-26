import { formatInches, parseDiameterInches } from "@/lib/utils";
import type {
  ApplicationSlug,
  CirculationMethod,
  Condition,
  ConversationMode,
  FormationClass,
  JobProfile,
} from "@/lib/types";

/**
 * Deterministic entity extraction for the Bitco AI prototype.
 *
 * This is intentionally rule-based and inspectable. When a real model
 * provider is connected, this module becomes the fallback / validation
 * layer rather than the primary interpreter — see docs/INTEGRATION.md.
 */

type Dict = Record<string, string[]>;

const APPLICATION_TERMS: Record<ApplicationSlug, string[]> = {
  "water-well": [
    "water well",
    "waterwell",
    "water-well",
    "domestic well",
    "ag well",
    "agricultural well",
    "irrigation well",
    "municipal well",
    "well driller",
    "potable",
  ],
  "oil-and-gas": [
    "oil",
    "gas well",
    "oilfield",
    "oil field",
    "workover",
    "wellbore",
    "surface hole",
    "production hole",
    "rathole",
    "cellar",
  ],
  mining: [
    "mining",
    "mine",
    "blasthole",
    "blast hole",
    "production hole pattern",
    "ore",
    "quarry",
    "aggregate",
    "dewatering hole",
  ],
  "mineral-exploration": [
    "exploration",
    "mineral exploration",
    "sampling",
    "sample recovery",
    "assay",
    "core",
    "coring",
    "rc drilling",
    "reverse circulation",
  ],
  construction: [
    "construction",
    "foundation",
    "caisson",
    "pier",
    "shoring",
    "soldier pile",
    "anchor",
    "micropile",
    "tieback",
    "footing",
  ],
  "horizontal-directional-drilling": [
    "hdd",
    "directional bore",
    "horizontal directional",
    "bore under",
    "pullback",
    "backream",
    "back ream",
    "utility bore",
    "conduit",
  ],
  geothermal: [
    "geothermal",
    "loop field",
    "ground loop",
    "heat pump",
    "closed loop",
    "geo loop",
  ],
  "environmental-monitoring": [
    "monitoring well",
    "environmental",
    "groundwater monitoring",
    "remediation",
    "soil boring",
    "site characterization",
    "piezometer",
  ],
};

const FORMATION_TERMS: Record<FormationClass, string[]> = {
  soft: [
    "soft",
    "clay",
    "silt",
    "mud",
    "topsoil",
    "loam",
    "soft shale",
    "unconsolidated sand",
    "alluvium",
    "overburden",
  ],
  medium: [
    "medium",
    "firm",
    "sandstone",
    "shale",
    "siltstone",
    "limestone",
    "mudstone",
    "moderately hard",
    "semi-consolidated",
  ],
  hard: [
    "hard",
    "granite",
    "basalt",
    "dolomite",
    "hard rock",
    "bedrock",
    "competent rock",
    "andesite",
    "rhyolite",
    "schist",
  ],
  "very-hard": [
    "very hard",
    "extremely hard",
    "quartzite",
    "chert",
    "taconite",
    "silicified",
    "flint",
    "diorite",
    "gabbro",
  ],
  abrasive: [
    "abrasive",
    "quartz",
    "sandy",
    "silica",
    "gritty",
    "wears fast",
    "abrasion",
  ],
  unconsolidated: [
    "unconsolidated",
    "gravel",
    "cobble",
    "boulder",
    "running sand",
    "flowing sand",
    "caving",
    "loose",
    "fill",
    "rubble",
  ],
  interbedded: [
    "interbedded",
    "mixed",
    "layered",
    "stringers",
    "alternating",
    "variable ground",
    "transition",
  ],
};

const CIRCULATION_TERMS: Record<CirculationMethod, string[]> = {
  mud: ["mud", "drilling fluid", "bentonite", "polymer", "wet rotary", "fluid"],
  air: ["air", "air rotary", "compressor", "dth", "down the hole", "dry air"],
  "air-mist": ["mist", "air mist", "misting"],
  foam: ["foam", "foaming agent", "stiff foam"],
  "reverse-circulation": ["reverse circulation", "rc", "dual wall", "dual-wall"],
  "flooded-reverse": ["flooded reverse", "reverse rotary", "suction"],
  unknown: [],
};

const CONDITION_TERMS: Record<Condition, string[]> = {
  new: ["new", "brand new", "unused"],
  rerun: ["rerun", "re-run", "second run"],
  rebuilt: ["rebuilt", "rebuild", "remanufactured", "refurbished"],
  retipped: ["retipped", "re-tipped", "retip", "re tip"],
  used: ["used", "surplus", "take-out", "takeout", "second hand"],
};

const PROBLEM_TERMS: Dict = {
  "gauge-wear": [
    "under gauge",
    "undergauge",
    "losing gauge",
    "out of gauge",
    "hole is tight",
    "tight hole",
    "diameter shrinking",
  ],
  "tooth-loss": [
    "losing teeth",
    "lost teeth",
    "broken teeth",
    "missing inserts",
    "lost inserts",
    "broken buttons",
    "cutters breaking",
    "chipped cutters",
    "lost cutters",
  ],
  "short-life": [
    "wearing too quickly",
    "wearing fast",
    "wears out",
    "short life",
    "not lasting",
    "burning up bits",
    "going through bits",
    "short runs",
    "dulling fast",
  ],
  "slow-penetration": [
    "slow",
    "slow penetration",
    "low rop",
    "not drilling",
    "penetration dropped",
    "rate of penetration",
    "taking forever",
    "barely moving",
  ],
  vibration: [
    "vibration",
    "chatter",
    "stick slip",
    "stick-slip",
    "bouncing",
    "whirl",
    "shaking",
  ],
  bearing: [
    "bearing",
    "cone locked",
    "locked cone",
    "lost a cone",
    "cone came off",
    "seal failure",
    "bearing failure",
  ],
  balling: ["balling", "balled up", "packing off", "packed off", "gumming"],
  deviation: ["deviation", "crooked hole", "off vertical", "wandering", "drifting"],
};

const RIG_TERMS: string[] = [
  "top drive",
  "rotary table",
  "table drive",
  "mud rotary rig",
  "air rotary rig",
  "cable tool",
  "sonic",
  "auger",
  "hollow stem",
  "direct push",
  "track rig",
  "truck rig",
  "hdd rig",
  "blasthole rig",
  "core rig",
  "workover rig",
];

const TIMELINE_TERMS: Dict = {
  immediate: [
    "asap",
    "today",
    "right now",
    "immediately",
    "rig is down",
    "rig down",
    "emergency",
    "urgent",
    "waiting on it",
    "hot shot",
    "hotshot",
  ],
  "this-week": ["this week", "tomorrow", "couple days", "few days", "by friday"],
  "next-week": ["next week", "week out", "10 days"],
  planning: ["next month", "planning", "budgeting", "quoting", "future job", "bid"],
};

const WEST_LOCATIONS = [
  "california",
  "bakersfield",
  "fresno",
  "sacramento",
  "los angeles",
  "san diego",
  "central valley",
  "nevada",
  "reno",
  "elko",
  "las vegas",
  "arizona",
  "phoenix",
  "tucson",
  "oregon",
  "portland",
  "bend",
  "washington",
  "spokane",
  "seattle",
  "idaho",
  "boise",
  "utah",
  "salt lake",
  "montana",
  "wyoming",
  "colorado",
  "new mexico",
  "alaska",
  "hawaii",
  "texas",
];

function hits(text: string, terms: string[]): string[] {
  return terms.filter((t) => text.includes(t));
}

export interface Extraction {
  patch: Partial<JobProfile>;
  /** Mode the text implies, if any. */
  impliedMode?: ConversationMode;
  /** Human-readable signals, used to explain the reasoning back to the user. */
  signals: string[];
  /** Raw problem categories detected. */
  problems: string[];
  /** True when the user is explicitly asking to stop answering questions. */
  wantsResultsNow: boolean;
}

export function extract(raw: string): Extraction {
  const text = ` ${raw.toLowerCase().replace(/\s+/g, " ")} `;
  const patch: Partial<JobProfile> = {};
  const signals: string[] = [];
  let impliedMode: ConversationMode | undefined;

  /* --- diameter ---------------------------------------------------- */
  const diameter = parseDiameterInches(raw);
  if (diameter && diameter >= 1 && diameter <= 60) {
    patch.diameterInches = diameter;
    patch.diameterLabel = formatInches(diameter);
    signals.push(`Hole diameter read as ${formatInches(diameter)}`);
  }

  /* --- application -------------------------------------------------- */
  for (const [slug, terms] of Object.entries(APPLICATION_TERMS) as [
    ApplicationSlug,
    string[],
  ][]) {
    if (hits(text, terms).length) {
      patch.application = slug;
      signals.push(`Application read as ${slug.replace(/-/g, " ")}`);
      break;
    }
  }

  /* --- formation ---------------------------------------------------- */
  const formationClasses: FormationClass[] = [];
  const formationWords: string[] = [];
  for (const [cls, terms] of Object.entries(FORMATION_TERMS) as [
    FormationClass,
    string[],
  ][]) {
    const found = hits(text, terms);
    if (found.length) {
      formationClasses.push(cls);
      formationWords.push(...found);
    }
  }
  if (formationClasses.length) {
    patch.formationClass = formationClasses;
    patch.formation = Array.from(new Set(formationWords)).join(", ");
    patch.abrasive = formationClasses.includes("abrasive");
    if (formationClasses.includes("very-hard")) patch.hardness = "very-hard";
    else if (formationClasses.includes("hard")) patch.hardness = "hard";
    else if (formationClasses.includes("interbedded")) patch.hardness = "mixed";
    else if (formationClasses.includes("medium")) patch.hardness = "medium";
    else if (
      formationClasses.includes("soft") ||
      formationClasses.includes("unconsolidated")
    )
      patch.hardness = "soft";
    signals.push(`Formation signals: ${patch.formation}`);
  }

  /* --- circulation --------------------------------------------------- */
  for (const [method, terms] of Object.entries(CIRCULATION_TERMS) as [
    CirculationMethod,
    string[],
  ][]) {
    if (method === "unknown") continue;
    if (hits(text, terms).length) {
      patch.circulation = method;
      signals.push(`Circulation read as ${method.replace(/-/g, " ")}`);
      break;
    }
  }

  /* --- connection ---------------------------------------------------- */
  const connectionMatch =
    raw.match(
      /(\d{1,2}(?:[- ]\d{1,2}\/\d{1,2})?)\s*"?\s*(api\s*reg(?:ular)?|reg\b|if\b|fh\b|api\s*if|beco|bw|nw|hw)/i,
    ) ?? raw.match(/\b(dhd\s*\d(?:\.\d)?|ql\s*\d{1,2}|sd\s*\d{1,2})\b/i);
  if (connectionMatch) {
    patch.connection = connectionMatch[0].trim();
    signals.push(`Connection read as ${patch.connection}`);
  }

  /* --- depth ---------------------------------------------------------- */
  const depth = raw.match(/(\d{2,5})\s*(?:ft\b|feet\b|'\s|foot\b)/i);
  if (depth) {
    patch.depthFeet = Number(depth[1]);
    signals.push(`Target depth read as ${depth[1]} ft`);
  }

  /* --- quantity -------------------------------------------------------- */
  const qty = raw.match(
    /\b(\d{1,3})\s*(?:x\b|each\b|ea\b|pcs?\b|pieces?\b|bits?\b|tools?\b)/i,
  );
  if (qty) {
    const n = Number(qty[1]);
    if (n > 0 && n < 1000) {
      patch.quantity = n;
      signals.push(`Quantity read as ${n}`);
    }
  }

  /* --- part number ------------------------------------------------------ */
  const part = raw.match(/\b([A-Z]{2,5}[- ]?\d{2,6}(?:[- ]?[A-Z0-9]{1,4})?)\b/);
  if (part && /\d/.test(part[1]) && !/^\d/.test(part[1])) {
    patch.partNumber = part[1].trim();
    impliedMode = "replace-a-tool";
    signals.push(`Possible part number: ${patch.partNumber}`);
  }

  /* --- condition preference ---------------------------------------------- */
  const conditions: Condition[] = [];
  for (const [cond, terms] of Object.entries(CONDITION_TERMS) as [
    Condition,
    string[],
  ][]) {
    if (hits(text, terms).length) conditions.push(cond);
  }
  if (conditions.length) {
    patch.conditionPreference = conditions;
    signals.push(`Condition preference: ${conditions.join(", ")}`);
  }
  if (/\b(open to options|whatever works|any condition|don'?t care)\b/.test(text)) {
    patch.conditionPreference = "open";
  }

  /* --- rig ---------------------------------------------------------------- */
  const rig = RIG_TERMS.find((t) => text.includes(t));
  if (rig) {
    patch.rig = rig;
    signals.push(`Rig or drive system: ${rig}`);
  }

  /* --- timeline ------------------------------------------------------------ */
  for (const [bucket, terms] of Object.entries(TIMELINE_TERMS)) {
    if (hits(text, terms).length) {
      patch.timeline =
        bucket === "immediate"
          ? "Immediate — rig waiting"
          : bucket === "this-week"
            ? "This week"
            : bucket === "next-week"
              ? "Next week"
              : "Planning ahead";
      signals.push(`Timeline read as ${patch.timeline}`);
      break;
    }
  }

  /* --- location -------------------------------------------------------------- */
  const loc = WEST_LOCATIONS.find((l) => text.includes(l));
  if (loc) {
    patch.location = loc.replace(/\b\w/g, (c) => c.toUpperCase());
    signals.push(`Delivery region read as ${patch.location}`);
  }

  /* --- problems / diagnosis -------------------------------------------------- */
  const problems: string[] = [];
  for (const [category, terms] of Object.entries(PROBLEM_TERMS)) {
    if (hits(text, terms).length) problems.push(category);
  }
  if (problems.length) {
    patch.problem = raw.trim();
    impliedMode = impliedMode === "replace-a-tool" ? "diagnose" : "diagnose";
    signals.push(`Performance issue detected: ${problems.join(", ")}`);
  }

  /* --- explicit intent ------------------------------------------------------- */
  if (
    /\b(open (up )?(an? )?(existing )?(hole|bore)|enlarge|ream out|opening (the )?hole|hole opener|open the hole)\b/.test(
      text,
    )
  ) {
    signals.push("Request involves enlarging an existing bore");
    patch.flags = ["enlarge-existing-bore"];
  }
  if (
    /\b(custom|one[- ]off|special|nothing standard|odd size|unusual|fabricate|build me)\b/.test(
      text,
    )
  ) {
    impliedMode = "custom-solution";
    signals.push("Request reads as a custom or non-standard requirement");
  }
  if (
    /\b(replace|replacement|same as|match (this|the)|swap out|equivalent)\b/.test(
      text,
    ) &&
    !problems.length
  ) {
    impliedMode = "replace-a-tool";
  }

  const wantsResultsNow =
    /\b(just show me|show me options|skip|no more questions|that'?s all i (know|have)|i don'?t know|not sure|unsure|show options)\b/.test(
      text,
    );

  return { patch, impliedMode, signals, problems, wantsResultsNow };
}

export const PROBLEM_LABELS: Record<string, string> = {
  "gauge-wear": "Losing gauge / hole going tight",
  "tooth-loss": "Teeth, inserts or cutters breaking",
  "short-life": "Short bit life",
  "slow-penetration": "Slow penetration rate",
  vibration: "Vibration or stick-slip",
  bearing: "Bearing or cone failure",
  balling: "Balling or packing off",
  deviation: "Hole deviation",
};
