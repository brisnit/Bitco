import { applicationBySlug } from "@/lib/data/applications";
import { products } from "@/lib/data/products";
import { AI_DISCLAIMER } from "@/lib/site";
import type {
  AssistantTurn,
  AttachmentRecord,
  ConversationMessage,
  ConversationMode,
  JobProfile,
  SlotKey,
} from "@/lib/types";
import { formatInches } from "@/lib/utils";
import { extract, PROBLEM_LABELS } from "./extract";
import { coreSlots, questionBank, slotPriority } from "./questions";
import { buildRecommendations, hasSlot, missingSlots } from "./rules";

/**
 * BITCO AI — DETERMINISTIC PROTOTYPE ENGINE
 *
 * A rules engine, not a model. It reads free text, fills a job profile, asks
 * for what is missing, and produces explainable candidate families. Every
 * output states its assumptions and defers final confirmation to a person.
 *
 * Replace with a model-backed ConversationProvider when one is available —
 * this module then becomes the validation and grounding layer.
 */

let messageCounter = 0;
function messageId(): string {
  messageCounter += 1;
  return `msg-${messageCounter}`;
}

/** Timestamps are ISO strings; nothing in the UI renders them as absolute time. */
function stamp(): string {
  return new Date().toISOString();
}

export function emptyProfile(mode: ConversationMode): JobProfile {
  return { mode, freeText: [], problems: [], flags: [] };
}

const MODE_OPENERS: Record<ConversationMode, string> = {
  "find-a-bit":
    "Tell me about the job — hole size, what you're drilling through, and the rig if you know it. Rough is fine; I'll ask for what's missing.",
  "replace-a-tool":
    "Let's match what you already have. If there's a part number or size stamping on the tool, start there. If the stamping is gone, describe it and we'll work backward.",
  diagnose:
    "Describe what the bit is doing. What it looks like coming out of the hole, how long it lasted, and what the ground is doing all help.",
  "custom-solution":
    "Tell me what the tool has to do downhole and what the rig can deliver at surface. Odd diameters, legacy connections and tight clearances are all normal here.",
  upload:
    "Send a photo of the tool or a specification sheet, and add whatever you know about the hole. I'll organize it for a specialist.",
};

/** Said out loud when the engine changes how it is treating the request. */
const MODE_SWITCH_NOTES: Partial<Record<ConversationMode, string>> = {
  diagnose:
    "I'm going to treat this as a performance problem rather than a straight selection question — that changes what matters.",
  "replace-a-tool":
    "Reading this as a replacement for something you already run, so I'll work backward from the existing tool.",
  "custom-solution":
    "This sounds like it falls outside standard catalog configurations, so I'll scope it as custom work.",
};

const MODE_TITLES: Record<ConversationMode, string> = {
  "find-a-bit": "Find a bit",
  "replace-a-tool": "Replace an existing tool",
  diagnose: "Diagnose a performance problem",
  "custom-solution": "Request a custom solution",
  upload: "Upload a photo or spec sheet",
};

/* ------------------------------------------------------------------ */
/* Safety guard                                                        */
/* ------------------------------------------------------------------ */

const UNSAFE_PATTERNS: RegExp[] = [
  /\bhow (much|many) (weight|wob|pressure|torque|rpm)\b/i,
  /\bwhat (weight|wob|rpm|pressure|torque|flow) should i\b/i,
  /\b(set|run) (it )?at what\b/i,
  /\bis it safe to\b/i,
  /\bcan i exceed\b/i,
  /\bmax(imum)? (torque|weight|pressure|pull)\b/i,
  /\bguarantee\b/i,
  /\bwill (this|it) definitely\b/i,
];

function needsSafetyDeferral(input: string): boolean {
  return UNSAFE_PATTERNS.some((re) => re.test(input));
}

const SAFETY_TEXT =
  "I'm not going to put a number on operating parameters or make a compatibility guarantee — those depend on your rig, the tool's verified specifications and conditions I can't see from here. What I can do is organize the requirement and hand it to a Bitco specialist who can review the actual equipment.";

/* ------------------------------------------------------------------ */
/* Profile merge                                                       */
/* ------------------------------------------------------------------ */

function mergeProfile(
  profile: JobProfile,
  patch: Partial<JobProfile>,
): JobProfile {
  const next: JobProfile = { ...profile };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined || value === null) continue;
    if (key === "freeText" || key === "problems" || key === "flags") continue;
    // Later statements override earlier ones — buyers correct themselves.
    (next as unknown as Record<string, unknown>)[key] = value;
  }
  if (patch.flags?.length) {
    next.flags = Array.from(new Set([...profile.flags, ...patch.flags]));
  }
  return next;
}

/* ------------------------------------------------------------------ */
/* Acknowledgement copy                                                */
/* ------------------------------------------------------------------ */

function acknowledge(profile: JobProfile, signals: string[]): string {
  const parts: string[] = [];

  if (profile.diameterInches) {
    parts.push(`${formatInches(profile.diameterInches)} hole`);
  }
  if (profile.application) {
    const app = applicationBySlug.get(profile.application);
    parts.push(app ? app.shortName.toLowerCase() : profile.application);
  }
  if (profile.formation) {
    parts.push(profile.formation);
  }
  if (profile.circulation && profile.circulation !== "unknown") {
    parts.push(`${profile.circulation.replace(/-/g, " ")} circulation`);
  }

  if (!parts.length) {
    return signals.length
      ? "Got it."
      : "Understood. A little more detail will let me narrow this properly.";
  }

  return `Got it — ${parts.join(", ")}.`;
}

function problemAcknowledgement(problems: string[]): string | null {
  if (!problems.length) return null;
  const labels = problems.map((p) => PROBLEM_LABELS[p] ?? p);
  if (labels.length === 1) {
    return `That reads as a ${labels[0].toLowerCase()} problem. Those usually come down to cutting structure, gauge protection or how the hole is being cleaned — in that order.`;
  }
  return `You're describing more than one symptom (${labels.join(", ").toLowerCase()}). That combination is worth a specialist looking at the actual tool.`;
}

/* ------------------------------------------------------------------ */
/* Question selection                                                  */
/* ------------------------------------------------------------------ */

function askedSlots(history: ConversationMessage[]): SlotKey[] {
  return history
    .filter((m) => m.question)
    .map((m) => m.question!.slot);
}

function nextQuestionSlot(
  profile: JobProfile,
  history: ConversationMessage[],
): SlotKey | null {
  const asked = askedSlots(history);
  const priority = slotPriority[profile.mode];
  for (const slot of priority) {
    if (hasSlot(profile, slot)) continue;
    if (asked.includes(slot)) continue;
    return slot;
  }
  return null;
}

/** A second, optional ask folded into the message text rather than a card. */
function secondaryPrompt(
  profile: JobProfile,
  history: ConversationMessage[],
  primary: SlotKey | null,
): string | null {
  const asked = askedSlots(history);
  const priority = slotPriority[profile.mode];
  for (const slot of priority) {
    if (slot === primary) continue;
    if (hasSlot(profile, slot)) continue;
    if (asked.includes(slot)) continue;
    switch (slot) {
      case "connection":
        return "If you have the connection in front of you, include it and I can skip a step later.";
      case "circulation":
        return "Mention whether you're on air or mud if you know — it changes the bearing package.";
      case "depth":
        return "Target depth helps too, if you have it.";
      case "location":
        return "Where it ships to is useful whenever you get to it.";
      case "timeline":
        return "And say the word if the rig is already down.";
      default:
        return null;
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Turn construction                                                   */
/* ------------------------------------------------------------------ */

function assistantMessage(
  text: string,
  extra: Partial<ConversationMessage> = {},
): ConversationMessage {
  return {
    id: messageId(),
    role: "assistant",
    text,
    createdAt: stamp(),
    ...extra,
  };
}

export function userMessage(text: string): ConversationMessage {
  return { id: messageId(), role: "user", text, createdAt: stamp() };
}

export function startConversation(
  mode: ConversationMode,
  seedText?: string,
): AssistantTurn {
  const profile = emptyProfile(mode);

  if (!seedText?.trim()) {
    // No opening statement yet — introduce the mode and invite one.
    return {
      messages: [assistantMessage(`${MODE_TITLES[mode]}. ${MODE_OPENERS[mode]}`)],
      profile,
      outstanding: coreSlots[mode],
      stage: "intake",
      readyForRequest: false,
    };
  }

  // The buyer has already said something. Skip the generic opener and
  // respond to what they actually wrote.
  return respond([], profile, seedText);
}

export function respond(
  history: ConversationMessage[],
  profile: JobProfile,
  input: string,
): AssistantTurn {
  const trimmed = input.trim();
  const result = extract(trimmed);

  let next = mergeProfile(profile, result.patch);
  next.freeText = [...profile.freeText, trimmed];
  next.problems = Array.from(
    new Set([...profile.problems, ...result.problems]),
  );

  // Mode escalation: a described symptom or a part number changes the job.
  let modeSwitchNote: string | null = null;
  if (result.impliedMode && result.impliedMode !== next.mode) {
    const wasDefault =
      profile.mode === "find-a-bit" || profile.mode === "upload";
    if (wasDefault || result.impliedMode === "diagnose") {
      modeSwitchNote = MODE_SWITCH_NOTES[result.impliedMode] ?? null;
      next = { ...next, mode: result.impliedMode };
    }
  }

  const messages: ConversationMessage[] = [];

  if (needsSafetyDeferral(trimmed)) {
    messages.push(assistantMessage(SAFETY_TEXT));
  }

  if (modeSwitchNote) {
    messages.push(assistantMessage(modeSwitchNote));
  }

  const ack = acknowledge(next, result.signals);
  const problemNote = problemAcknowledgement(result.problems);
  messages.push(assistantMessage(problemNote ? `${ack} ${problemNote}` : ack));

  const missing = missingSlots(next);
  const asked = askedSlots(history).length;
  const coreComplete = missing.length === 0;
  const enoughAsked = asked >= 4;
  const shouldRecommend =
    coreComplete || result.wantsResultsNow || enoughAsked;

  if (!shouldRecommend) {
    const slot = nextQuestionSlot(next, history);
    if (slot) {
      const secondary = secondaryPrompt(next, history, slot);
      messages.push(
        assistantMessage(secondary ?? "", {
          question: questionBank[slot],
        }),
      );
      return {
        messages,
        profile: next,
        outstanding: missing,
        stage: asked === 0 ? "intake" : "clarifying",
        readyForRequest: false,
      };
    }
  }

  /* --- recommendations ------------------------------------------------ */
  const recommendations = buildRecommendations(next, {
    catalog: products,
    verifiedStock: false,
    problems: next.problems,
  });

  const lead =
    result.wantsResultsNow && missing.length
      ? "Fair enough — here's what I can narrow with what you've given me. The gaps are listed on each card, and they'll change the answer."
      : next.mode === "diagnose"
        ? "Here's how I'd frame the problem for a specialist, along with the families worth discussing."
        : "Here's where I'd start. Each one shows the reasoning, what I assumed, and what's still missing.";

  messages.push(
    assistantMessage(lead, {
      recommendations,
      profileSnapshot: next,
    }),
  );

  // Keep collecting — a recommendation is a starting point, not the end of
  // the conversation. The next unanswered slot sharpens it.
  const followUp = nextQuestionSlot(next, [...history, ...messages]);
  if (followUp) {
    messages.push(
      assistantMessage(
        "One more thing and I can tighten this up.",
        { question: questionBank[followUp] },
      ),
    );
  }

  // Stated once in the stream. It also sits permanently under the composer,
  // so repeating it on every turn only adds noise.
  const alreadyDisclaimed = history.some((m) => m.text === AI_DISCLAIMER);
  if (!alreadyDisclaimed) {
    messages.push(assistantMessage(AI_DISCLAIMER));
  }

  return {
    messages,
    profile: next,
    outstanding: missing,
    stage: missing.length ? "recommending" : "ready",
    readyForRequest: true,
  };
}

export function attachFile(
  history: ConversationMessage[],
  profile: JobProfile,
  file: { name: string; size: number; type: string },
): AssistantTurn {
  const record: AttachmentRecord = {
    id: `att-${history.length + 1}`,
    name: file.name,
    sizeLabel: formatBytes(file.size),
    kind: file.type.startsWith("image/") ? "photo" : "document",
    receivedAt: stamp(),
  };

  const next: JobProfile = {
    ...profile,
    attachments: [...(profile.attachments ?? []), record],
  };

  const messages: ConversationMessage[] = [
    {
      id: messageId(),
      role: "user",
      text: `Attached ${record.name}`,
      attachment: record,
      createdAt: stamp(),
    },
    assistantMessage(
      record.kind === "photo"
        ? "Document received — it's attached to this request and a specialist will review it. I'm not analysing the image myself, so in the meantime tell me the measured outside diameter and the connection if you have them."
        : "Document received and attached to this request. A specialist will read it. If the hole size and connection are in there, repeat them here so I can use them now.",
    ),
  ];

  const slot = nextQuestionSlot(next, history);
  if (slot) {
    messages.push(assistantMessage("", { question: questionBank[slot] }));
  }

  return {
    messages,
    profile: next,
    outstanding: missingSlots(next),
    stage: "clarifying",
    readyForRequest: false,
  };
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
