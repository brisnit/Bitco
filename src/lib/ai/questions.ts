import type { AssistantQuestion, ConversationMode, SlotKey } from "@/lib/types";

/**
 * Question bank. One question per slot, phrased the way a specialist would
 * actually ask it — short, specific, and answerable from the rig floor.
 */
export const questionBank: Record<SlotKey, AssistantQuestion> = {
  application: {
    slot: "application",
    prompt: "What kind of drilling is this?",
    helper: "This sets which tool families are even in the running.",
    options: [
      { label: "Water well", value: "water well" },
      { label: "Oil & gas", value: "oil and gas" },
      { label: "Mining", value: "mining" },
      { label: "Mineral exploration", value: "mineral exploration" },
      { label: "Construction / foundation", value: "construction foundation" },
      { label: "HDD", value: "hdd directional bore" },
      { label: "Geothermal", value: "geothermal loop field" },
      { label: "Environmental", value: "environmental monitoring well" },
    ],
    allowFreeText: true,
  },
  diameter: {
    slot: "diameter",
    prompt: "What hole diameter do you need?",
    helper: "Finished size, in inches. Fractions are fine.",
    options: [
      { label: '6-1/4"', value: '6-1/4"' },
      { label: '7-7/8"', value: '7-7/8"' },
      { label: '8-3/4"', value: '8-3/4"' },
      { label: '9-7/8"', value: '9-7/8"' },
      { label: '12-1/4"', value: '12-1/4"' },
      { label: '17-1/2"', value: '17-1/2"' },
      { label: '24"', value: '24"' },
    ],
    allowFreeText: true,
    inputHint: 'e.g. 12-1/4" or 12.25 in',
  },
  formation: {
    slot: "formation",
    prompt: "What are you drilling through?",
    helper:
      "Rock type or ground description. If it changes with depth, say so — that matters.",
    options: [
      { label: "Clay / silt", value: "clay and silt, soft" },
      { label: "Sand & gravel", value: "sand gravel unconsolidated" },
      { label: "Sandstone / shale", value: "sandstone shale medium" },
      { label: "Granite / basalt", value: "granite basalt hard rock" },
      { label: "Quartzite / chert", value: "quartzite chert very hard abrasive" },
      { label: "Mixed with cobble", value: "interbedded mixed with cobble boulders" },
    ],
    allowFreeText: true,
  },
  hardness: {
    slot: "hardness",
    prompt: "How hard and how abrasive is it?",
    helper:
      "Abrasion and hardness are different problems. Abrasion wears gauge; hardness limits penetration.",
    options: [
      { label: "Soft, not abrasive", value: "soft not abrasive" },
      { label: "Medium", value: "medium formation" },
      { label: "Hard", value: "hard rock" },
      { label: "Hard and abrasive", value: "hard abrasive quartz" },
      { label: "Mixed / unpredictable", value: "interbedded mixed variable ground" },
    ],
    allowFreeText: true,
  },
  circulation: {
    slot: "circulation",
    prompt: "How are you cleaning the hole?",
    helper:
      "Air and mud packages are not interchangeable, particularly on bearings.",
    options: [
      { label: "Mud / drilling fluid", value: "mud drilling fluid" },
      { label: "Air", value: "air rotary" },
      { label: "Air mist", value: "air mist" },
      { label: "Foam", value: "foam" },
      { label: "Reverse circulation", value: "reverse circulation" },
      { label: "Not sure yet", value: "not sure" },
    ],
    allowFreeText: true,
  },
  rig: {
    slot: "rig",
    prompt: "What rig or drive system is this running on?",
    helper:
      "Make and model is ideal. Available weight on bit and RPM is the next best thing.",
    options: [
      { label: "Top drive", value: "top drive" },
      { label: "Rotary table", value: "rotary table" },
      { label: "Air rotary rig", value: "air rotary rig" },
      { label: "Mud rotary rig", value: "mud rotary rig" },
      { label: "HDD rig", value: "hdd rig" },
      { label: "Track / blasthole rig", value: "track rig blasthole" },
    ],
    allowFreeText: true,
  },
  connection: {
    slot: "connection",
    prompt: "What connection do you need?",
    helper:
      "Confirmed, not assumed from nominal size — mixed strings often carry more than one.",
    options: [
      { label: '2-3/8" API Reg', value: '2-3/8" API Reg' },
      { label: '2-7/8" API Reg', value: '2-7/8" API Reg' },
      { label: '3-1/2" API Reg', value: '3-1/2" API Reg' },
      { label: '4-1/2" API Reg', value: '4-1/2" API Reg' },
      { label: '6-5/8" API Reg', value: '6-5/8" API Reg' },
      { label: "DTH shank", value: "DTH hammer shank" },
      { label: "Need help identifying", value: "need help identifying connection" },
    ],
    allowFreeText: true,
  },
  depth: {
    slot: "depth",
    prompt: "How deep are you going?",
    helper: "Total depth for this hole, in feet.",
    options: [
      { label: "Under 200 ft", value: "150 ft" },
      { label: "200 – 600 ft", value: "400 ft" },
      { label: "600 – 1,500 ft", value: "1000 ft" },
      { label: "Over 1,500 ft", value: "2500 ft" },
    ],
    allowFreeText: true,
  },
  condition: {
    slot: "condition",
    prompt: "New, rerun, rebuilt — or open to options?",
    helper: "Being flexible here often improves both availability and price.",
    options: [
      { label: "New only", value: "new" },
      { label: "Rerun acceptable", value: "rerun" },
      { label: "Rebuilt acceptable", value: "rebuilt" },
      { label: "Retipped acceptable", value: "retipped" },
      { label: "Open to options", value: "open to options" },
    ],
    allowFreeText: true,
  },
  timeline: {
    slot: "timeline",
    prompt: "When do you need it?",
    helper: "If the rig is down, say so — that changes how this gets handled.",
    options: [
      { label: "Rig is down — now", value: "rig is down asap" },
      { label: "This week", value: "this week" },
      { label: "Next week", value: "next week" },
      { label: "Planning ahead", value: "planning ahead" },
    ],
    allowFreeText: true,
  },
  location: {
    slot: "location",
    prompt: "Where does it need to ship?",
    helper: "City and state is enough. Job site or yard, either works.",
    options: [
      { label: "California", value: "California" },
      { label: "Nevada", value: "Nevada" },
      { label: "Arizona", value: "Arizona" },
      { label: "Oregon / Washington", value: "Oregon" },
      { label: "Elsewhere", value: "other location" },
    ],
    allowFreeText: true,
    inputHint: "City, state",
  },
  partNumber: {
    slot: "partNumber",
    prompt: "Do you have a part number or size stamping off the current tool?",
    helper: "Even a partial stamping helps. If there is nothing legible, say so.",
    options: [
      { label: "Nothing legible", value: "no part number, stamping worn off" },
      { label: "I can send a photo", value: "I have a photo of the tool" },
    ],
    allowFreeText: true,
    inputHint: "Part number or stamping",
  },
  problem: {
    slot: "problem",
    prompt: "What is the bit doing that it should not be?",
    helper: "Describe what you are seeing when it comes out of the hole.",
    options: [
      { label: "Wearing out too fast", value: "wearing too quickly, short life" },
      { label: "Losing teeth / inserts", value: "losing teeth and inserts" },
      { label: "Coming out under gauge", value: "coming out under gauge" },
      { label: "Penetration dropped off", value: "slow penetration rate" },
      { label: "Vibration / chatter", value: "vibration and chatter" },
      { label: "Bearing or cone failure", value: "bearing failure, cone locked" },
    ],
    allowFreeText: true,
  },
  industry: {
    slot: "industry",
    prompt: "What industry is this work in?",
    options: [
      { label: "Water well", value: "water well" },
      { label: "Oil & gas", value: "oil and gas" },
      { label: "Mining", value: "mining" },
      { label: "Construction", value: "construction" },
      { label: "Environmental", value: "environmental" },
    ],
    allowFreeText: true,
  },
  quantity: {
    slot: "quantity",
    prompt: "How many do you need?",
    options: [
      { label: "1", value: "1 each" },
      { label: "2 – 5", value: "3 each" },
      { label: "6 – 20", value: "10 each" },
      { label: "Ongoing program", value: "ongoing program, recurring" },
    ],
    allowFreeText: true,
  },
};

/**
 * Slot priority per mode. The engine walks this list and asks for the first
 * thing it does not have.
 */
export const slotPriority: Record<ConversationMode, SlotKey[]> = {
  "find-a-bit": [
    "application",
    "diameter",
    "formation",
    "circulation",
    "connection",
    "condition",
    "timeline",
    "location",
  ],
  "replace-a-tool": [
    "partNumber",
    "diameter",
    "application",
    "connection",
    "formation",
    "condition",
    "timeline",
    "location",
  ],
  diagnose: [
    "problem",
    "formation",
    "diameter",
    "application",
    "circulation",
    "rig",
    "timeline",
  ],
  "custom-solution": [
    "application",
    "diameter",
    "connection",
    "formation",
    "timeline",
    "location",
  ],
  upload: ["application", "diameter", "connection", "formation", "timeline"],
};

/**
 * Slots that must be answered before the engine will produce anything
 * stronger than "potential match".
 */
export const coreSlots: Record<ConversationMode, SlotKey[]> = {
  "find-a-bit": ["application", "diameter", "formation"],
  "replace-a-tool": ["diameter", "application"],
  diagnose: ["problem", "formation", "diameter"],
  "custom-solution": ["diameter", "application"],
  upload: ["application", "diameter"],
};
