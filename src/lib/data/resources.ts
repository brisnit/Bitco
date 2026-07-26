import type { ResourceArticle } from "@/lib/types";

/**
 * Resource articles — EDITABLE MOCK CONTENT.
 * Written conservatively from general industry practice. Nothing here is an
 * engineering guarantee. Bitco should review before publication.
 */
export const resources: ResourceArticle[] = [
  {
    slug: "choosing-a-drill-bit-by-formation",
    title: "How to choose a drill bit by formation",
    kicker: "Selection",
    summary:
      "Formation is the first filter, not the last. What to look at before you start comparing part numbers.",
    readMinutes: 6,
    category: "Selection",
    updated: "2026-01-15",
    sections: [
      {
        heading: "Start with what the ground actually is",
        body: [
          "Formation descriptions get compressed into single words — hard, soft, abrasive — but those words carry a lot of variation. A hard formation that is homogeneous behaves very differently from a hard formation broken up by fractures and voids, and both behave differently from a medium formation with hard stringers in it.",
          "Before selecting anything, write down the interval by depth and describe what is in it: rock type, whether it is consolidated, whether it is abrasive, and whether it changes.",
        ],
      },
      {
        heading: "The three questions that narrow it quickly",
        body: [
          "Most bit conversations resolve faster when three things are on the table:",
        ],
        list: [
          "How hard is it? This narrows cutting structure — steel teeth, carbide inserts, PDC cutters or percussion buttons.",
          "How abrasive is it? This drives gauge protection and carbide grade more than it drives penetration rate.",
          "Is it consistent? Consistency favors fixed cutter designs. Interbedded and cobbly ground usually favors roller cone or percussion.",
        ],
      },
      {
        heading: "Then check what the rig can deliver",
        body: [
          "A cutting structure only performs inside the parameter window it was designed for. Available weight on bit, rotary speed, flow rate and — for percussion work — air volume and pressure at depth all constrain the answer.",
          "A recommendation that ignores rig capability is a guess. If you are unsure of your rig's numbers, that is worth confirming before ordering anything.",
        ],
      },
      {
        heading: "What to bring to the conversation",
        body: [
          "The more of the following you have, the faster a specialist can narrow the options:",
        ],
        list: [
          "Finished hole diameter and the casing or completion plan",
          "Formation by interval, with depths",
          "Rig make and available weight on bit and RPM",
          "Circulation method and flow rate or air package",
          "Drill pipe connection",
          "What you ran last time and how it came out",
        ],
      },
    ],
    related: ["tricone-versus-pdc", "reading-bit-wear-patterns"],
  },
  {
    slug: "tricone-versus-pdc",
    title: "Tricone versus PDC: how the decision usually goes",
    kicker: "Selection",
    summary:
      "Neither one is better. They fail in different ways, and the formation decides which failure mode you can afford.",
    readMinutes: 7,
    category: "Selection",
    updated: "2026-02-04",
    sections: [
      {
        heading: "Two different ways of removing rock",
        body: [
          "A tricone crushes and gouges. Three cones roll across the face, and the teeth or inserts fail the rock in compression. A PDC shears. Fixed cutters plane material off the face continuously, more like a lathe tool than a hammer.",
          "That difference explains most of what follows. Crushing tolerates variation. Shearing rewards consistency.",
        ],
      },
      {
        heading: "Where PDC tends to win",
        body: [
          "In consistent, drillable formations without hard stringers or cobble, a PDC can stay in the hole far longer and drill considerably faster than a roller cone. There are no bearings to fail, which removes a whole class of downhole failure.",
          "Long intervals of uniform shale, evaporite or well-behaved sandstone are the classic case.",
        ],
      },
      {
        heading: "Where a tricone tends to win",
        body: [
          "Mixed ground, cobble, chert nodules, fractured rock and intervals where the formation changes several times all favor roller cone tooling. Impact damage to PDC cutters is expensive and can happen quickly.",
          "Roller cone bits also cover a wider size range in most inventories, which matters when a specific hole size is required and time is short.",
        ],
      },
      {
        heading: "The economics are per foot, not per bit",
        body: [
          "A PDC generally costs more up front. Whether it costs less overall depends on footage per run and on trip time — which is a function of depth, rig capability and how confident you are about the interval.",
          "In shallow work with fast trips, the calculation frequently favors roller cone. In deep work with long trips, footage per run carries much more weight.",
        ],
      },
      {
        heading: "When the answer is neither",
        body: [
          "In hard, competent rock with adequate air, down-the-hole percussion often outperforms both. And where the objective is sample quality rather than penetration rate, the method drives the tool, not the other way around.",
        ],
      },
    ],
    related: ["choosing-a-drill-bit-by-formation", "mill-tooth-versus-tci"],
  },
  {
    slug: "mill-tooth-versus-tci",
    title: "Understanding mill tooth and TCI options",
    kicker: "Selection",
    summary:
      "Both are roller cone bits. The cutting structure changes what the bit is good at and what wears it out.",
    readMinutes: 5,
    category: "Selection",
    updated: "2026-01-28",
    sections: [
      {
        heading: "Mill tooth",
        body: [
          "Mill tooth — also called steel tooth — bits have teeth machined directly into the cone and then hardfaced. Teeth can be tall and widely spaced for soft ground, or short and closely spaced for firmer formations.",
          "They generally drill faster than insert bits in the ground they suit, cost less, and are more tolerant of the balling that happens in sticky clays. Wear is the limit: in abrasive rock the hardfacing goes, then the teeth.",
        ],
      },
      {
        heading: "Tungsten carbide insert",
        body: [
          "TCI bits use pressed carbide inserts set into the cone. Insert shape ranges from long chisel forms for softer ground to short conical and hemispherical forms for hard and abrasive rock.",
          "They hold up far better in abrasion and in hard formations, and they typically cost more. In soft sticky ground they can underperform a mill tooth bit of the same size.",
        ],
      },
      {
        heading: "Gauge protection is a separate decision",
        body: [
          "Whichever cutting structure you choose, gauge protection is what keeps the hole to size. In abrasive ground the gauge row usually fails first — and an under-gauge hole causes trouble for everything that follows, from the next bit to the casing run.",
          "If your bits are coming back under gauge, that is a specific problem worth raising specifically.",
        ],
      },
      {
        heading: "Bearings and seals",
        body: [
          "Open roller bearings are simple and inexpensive but depend on the drilling fluid for cooling. Sealed roller and sealed journal designs protect the bearing from cuttings and generally last longer under load.",
          "Air drilling changes the requirement entirely — an air-cooled bearing package is not interchangeable with a mud-lubricated one. Confirm circulation method before selecting a bearing.",
        ],
      },
    ],
    related: ["tricone-versus-pdc", "reading-bit-wear-patterns"],
  },
  {
    slug: "reading-bit-wear-patterns",
    title: "What bit wear patterns may reveal",
    kicker: "Diagnostics",
    summary:
      "A dull bit carries a record of the run. Here is what to photograph and what the common patterns may point toward.",
    readMinutes: 6,
    category: "Diagnostics",
    updated: "2026-03-02",
    sections: [
      {
        heading: "Look at the whole bit, not just the worst spot",
        body: [
          "Wear is rarely uniform, and the pattern matters more than the amount. Where the wear is concentrated says something about how the bit was loaded and how the hole was being cleaned.",
          "The observations below are common starting points, not conclusions. Confirm any diagnosis with a specialist who can review the actual tool.",
        ],
      },
      {
        heading: "Common patterns worth noting",
        body: ["A few patterns come up repeatedly:"],
        list: [
          "Even wear across the face, bit still in gauge — often a normal, well-matched run. Consider whether you pulled too early.",
          "Gauge row worn while the face still has structure — commonly points toward abrasion and gauge protection, not the cutting structure.",
          "Broken or lost teeth and inserts — often impact related. Look at formation transitions, cobble and whether the bit was run in ground it was not designed for.",
          "Heat checking or discoloration — frequently a cooling and hole-cleaning question.",
          "Cone or bearing looseness with cutting structure remaining — usually a bearing package or parameter conversation.",
          "Balled-up face with little wear — typically a hydraulics and formation-stickiness issue rather than a bit selection issue.",
        ],
      },
      {
        heading: "What to record while the bit is in front of you",
        body: [
          "Once the bit is in the yard, the run detail is usually gone. Write it down at the rig:",
        ],
        list: [
          "Depth in and depth out, and total footage",
          "Hours on the bit",
          "Weight on bit and RPM actually used",
          "Flow rate or air package",
          "What the formation did during the run",
          "Anything unusual — torque spikes, vibration, lost circulation",
        ],
      },
      {
        heading: "Then photograph it properly",
        body: [
          "Photographs are how a specialist reviews a tool remotely. Clean the bit, shoot in daylight, and get the face, the side profile, the gauge and the connection. Put a tape measure in at least one frame.",
        ],
      },
    ],
    related: ["photographing-a-used-bit", "information-before-a-quote"],
  },
  {
    slug: "information-before-a-quote",
    title: "Information to collect before requesting a quote",
    kicker: "Procurement",
    summary:
      "A short checklist that turns a two-day back-and-forth into a same-conversation answer.",
    readMinutes: 4,
    category: "Procurement",
    updated: "2026-02-18",
    sections: [
      {
        heading: "The core six",
        body: [
          "If you have these six items, most requests can be scoped without a follow-up call:",
        ],
        list: [
          "Hole diameter — the finished size you need, in inches",
          "Formation — what you are drilling, by interval if it changes",
          "Connection — the drill pipe or drive connection, confirmed rather than assumed",
          "Circulation — mud, air, air-mist, foam or reverse",
          "Rig — make and model, or at least available weight on bit and RPM",
          "Timeline and destination — when you need it and where it ships",
        ],
      },
      {
        heading: "Helpful, not essential",
        body: ["These shorten the conversation further when they exist:"],
        list: [
          "Current or previous part number",
          "Photos of the tool coming out of the hole",
          "Run records — footage, hours, parameters",
          "Quantity and whether this is a one-time buy or a program",
          "Whether rerun, rebuilt or retipped options are acceptable",
        ],
      },
      {
        heading: "For purchasing and procurement",
        body: [
          "If a purchase order needs specific documentation, say so up front. Line-item descriptions, part numbering conventions, freight terms and required lead-time confirmations are all easier to get right the first time than to correct afterward.",
        ],
      },
      {
        heading: "If you do not have all of it",
        body: [
          "Send what you have. Bitco AI will organize the request and flag what is missing, and a specialist can work with partial information — it just means one more exchange.",
        ],
      },
    ],
    related: ["photographing-a-used-bit", "choosing-a-drill-bit-by-formation"],
  },
  {
    slug: "hole-openers-versus-drill-bits",
    title: "How hole openers differ from drill bits",
    kicker: "Selection",
    summary:
      "They are not larger drill bits. Three numbers decide the conversation, and hole size is only one of them.",
    readMinutes: 5,
    category: "Selection",
    updated: "2026-01-08",
    sections: [
      {
        heading: "The job is different",
        body: [
          "A drill bit cuts the full face of a new hole. A hole opener follows an existing pilot bore and cuts only the annulus between the pilot diameter and the finished diameter.",
          "That means the pilot hole carries the direction and the opener carries the cutting load. The two are designed together, not selected separately.",
        ],
      },
      {
        heading: "Three numbers before anything else",
        body: [
          "Almost every hole opener conversation begins in the same place:",
        ],
        list: [
          "Pilot diameter — the existing bore the tool will follow",
          "Finished diameter — the size you need when you are done",
          "Connection — the drill pipe connection above the tool",
        ],
      },
      {
        heading: "Then torque and formation",
        body: [
          "Cutting a large annulus takes considerably more torque than drilling a small hole. Rig torque and pull-down capacity frequently set the practical ceiling on finished diameter, regardless of what tooling exists.",
          "Formation then decides the cutter package — roller cutters for firmer and abrasive ground, fixed carbide-armored blades for softer ground.",
        ],
      },
      {
        heading: "Staged enlargement",
        body: [
          "Large finished diameters are often reached in more than one pass. Whether staging is necessary depends on rig capability, formation and hole stability — it is a plan worth working through before ordering tooling for a single pass that the rig may not complete.",
        ],
      },
    ],
    related: ["choosing-a-drill-bit-by-formation", "information-before-a-quote"],
  },
  {
    slug: "photographing-a-used-bit",
    title: "How to photograph a used bit for identification",
    kicker: "Field Practice",
    summary:
      "Six photographs and one measurement usually settle what a tool is. Here is how to take them.",
    readMinutes: 4,
    category: "Field Practice",
    updated: "2026-03-11",
    sections: [
      {
        heading: "Clean it first",
        body: [
          "Mud and cuttings hide stamping, wear patterns and carbide condition — the three things anyone looking at the photo needs to see. A wash and a wire brush on the stamped areas make the difference between a guess and an identification.",
        ],
      },
      {
        heading: "The six shots",
        body: ["Shoot in daylight or bright shade. Avoid direct flash on steel."],
        list: [
          "Straight down on the cutting face, whole bit in frame",
          "Side profile showing the full body and gauge",
          "Close shot of the gauge row and any wear on it",
          "The connection — pin or box — including thread form",
          "Any stamped markings, size callouts or serial numbers",
          "A wide shot with a tape measure across the outside diameter",
        ],
      },
      {
        heading: "Measure the outside diameter",
        body: [
          "Nominal size and measured size diverge on a used tool, and that difference is itself useful information. Measure across the widest point of the cutting structure and note the number with the photos.",
        ],
      },
      {
        heading: "Add context in one line",
        body: [
          "What rig it was on, what it was drilling, roughly how deep, and what circulation was in use. That one sentence removes most of the ambiguity a photo leaves behind.",
        ],
      },
      {
        heading: "A note on identification",
        body: [
          "Photographs support identification; they do not confirm it. A specialist will confirm the family, the size and the replacement options before anything is quoted or shipped.",
        ],
      },
    ],
    related: ["reading-bit-wear-patterns", "information-before-a-quote"],
  },
];

export const resourceBySlug = new Map(resources.map((r) => [r.slug, r]));
