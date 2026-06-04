import type {
  Claim,
  PanelLens,
  Persona,
  ReasoningBasis,
  Verdict,
} from "./types";
import {
  personaPrompt,
  selectArchetypes,
  synthesisPrompt,
  type ArchetypeSeed,
} from "./prompts";

export const GEMINI_MODEL = "gemini-2.5-flash";
export const ANTHROPIC_MODEL = "claude-sonnet-4-20250514";

const VALID_BASES: ReasoningBasis[] = [
  "stated-need",
  "behavioral-pattern",
  "market-analog",
  "demographic-inference",
  "psychographic",
];

function coerceBasis(value: unknown): ReasoningBasis {
  if (typeof value === "string" && VALID_BASES.includes(value as ReasoningBasis)) {
    return value as ReasoningBasis;
  }
  return "behavioral-pattern";
}

function coerceClaim(value: unknown): Claim {
  const v = (value ?? {}) as Record<string, unknown>;
  return {
    text: typeof v.text === "string" ? v.text : "",
    basis: coerceBasis(v.basis),
  };
}

function clampScore(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(n)) return 50;
  return Math.max(0, Math.min(100, Math.round(n)));
}

// Models sometimes wrap JSON in prose or code fences. Pull the first balanced
// JSON object or array out of the text.
function extractJson(text: string): string {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenceMatch ? fenceMatch[1].trim() : trimmed;
  const firstObj = body.indexOf("{");
  const firstArr = body.indexOf("[");
  let start = -1;
  if (firstObj === -1) start = firstArr;
  else if (firstArr === -1) start = firstObj;
  else start = Math.min(firstObj, firstArr);
  if (start === -1) return body;
  const open = body[start];
  const close = open === "{" ? "}" : "]";
  let depth = 0;
  for (let i = start; i < body.length; i++) {
    if (body[i] === open) depth++;
    else if (body[i] === close) {
      depth--;
      if (depth === 0) return body.slice(start, i + 1);
    }
  }
  return body.slice(start);
}

async function callGemini(
  prompt: string,
  apiKey: string,
  temperature: number
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature,
        responseMimeType: "application/json",
        maxOutputTokens: 1600,
      },
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Gemini request failed (${res.status}): ${detail.slice(0, 300)}`);
  }
  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text ?? "")
      .join("") ?? "";
  if (!text) throw new Error("Gemini returned an empty response.");
  return text;
}

async function callAnthropic(
  prompt: string,
  apiKey: string
): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: ANTHROPIC_MODEL,
      max_tokens: 1600,
      temperature: 0.4,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Anthropic request failed (${res.status}): ${detail.slice(0, 300)}`
    );
  }
  const data = await res.json();
  const text =
    data?.content?.map((c: { text?: string }) => c.text ?? "").join("") ?? "";
  if (!text) throw new Error("Anthropic returned an empty response.");
  return text;
}

function parsePersona(raw: string, seed: ArchetypeSeed, index: number): Persona {
  const parsed = JSON.parse(extractJson(raw)) as Record<string, unknown>;
  const name =
    typeof parsed.name === "string" && parsed.name.trim()
      ? parsed.name.trim()
      : `Panelist ${index + 1}`;
  return {
    id: `live-${index}-${name.toLowerCase().replace(/[^a-z]/g, "").slice(0, 12)}`,
    name,
    archetype:
      typeof parsed.archetype === "string" && parsed.archetype.trim()
        ? parsed.archetype.trim()
        : seed.archetype,
    background: typeof parsed.background === "string" ? parsed.background : "",
    motivation: typeof parsed.motivation === "string" ? parsed.motivation : "",
    loves: coerceClaim(parsed.loves),
    confusion: coerceClaim(parsed.confusion),
    objection: coerceClaim(parsed.objection),
    willingnessToUse: clampScore(parsed.willingnessToUse),
    quote: typeof parsed.quote === "string" ? parsed.quote : "",
  };
}

export async function generatePanelLive(
  idea: string,
  audience: string,
  lens: PanelLens,
  geminiKey: string
): Promise<Persona[]> {
  const seeds = selectArchetypes(lens);
  const results = await Promise.all(
    seeds.map(async (seed, index) => {
      const prompt = personaPrompt(idea, audience, seed);
      // Vary temperature slightly per persona to push voices apart.
      const temperature = 0.85 + (index % 3) * 0.05;
      const raw = await callGemini(prompt, geminiKey, temperature);
      return parsePersona(raw, seed, index);
    })
  );
  return results;
}

export async function synthesizeVerdictLive(
  idea: string,
  audience: string,
  personas: Persona[],
  lens: PanelLens,
  keys: { anthropicKey?: string; geminiKey?: string }
): Promise<Verdict> {
  const personasJson = JSON.stringify(
    personas.map((p) => ({
      name: p.name,
      archetype: p.archetype,
      loves: p.loves.text,
      confusion: p.confusion.text,
      objection: p.objection.text,
      willingnessToUse: p.willingnessToUse,
    }))
  );
  const prompt = synthesisPrompt(idea, audience, personasJson, lens);

  let raw: string;
  if (keys.anthropicKey) {
    raw = await callAnthropic(prompt, keys.anthropicKey);
  } else if (keys.geminiKey) {
    raw = await callGemini(prompt, keys.geminiKey, 0.4);
  } else {
    throw new Error("No synthesis key available.");
  }

  const parsed = JSON.parse(extractJson(raw)) as Record<string, unknown>;
  const decisionRaw =
    typeof parsed.decision === "string" ? parsed.decision.toLowerCase() : "refine";
  const decision: Verdict["decision"] =
    decisionRaw === "build" || decisionRaw === "rethink"
      ? (decisionRaw as Verdict["decision"])
      : "refine";

  const computedAvg = Math.round(
    personas.reduce((s, p) => s + p.willingnessToUse, 0) /
      Math.max(1, personas.length)
  );

  const riskyRaw = Array.isArray(parsed.riskyAssumptions)
    ? (parsed.riskyAssumptions as Record<string, unknown>[])
    : [];
  const riskyAssumptions = riskyRaw.slice(0, 3).map((r) => ({
    assumption: typeof r.assumption === "string" ? r.assumption : "",
    why: typeof r.why === "string" ? r.why : "",
  }));

  const nt = (parsed.nextTest ?? {}) as Record<string, unknown>;

  return {
    decision,
    headline:
      typeof parsed.headline === "string" ? parsed.headline : "Panel reckoning complete.",
    rationale: typeof parsed.rationale === "string" ? parsed.rationale : "",
    riskyAssumptions,
    nextTest: {
      title: typeof nt.title === "string" ? nt.title : "Run five problem interviews",
      description: typeof nt.description === "string" ? nt.description : "",
      type: typeof nt.type === "string" ? nt.type : "Problem interviews",
    },
    panelAverage:
      typeof parsed.panelAverage === "number"
        ? clampScore(parsed.panelAverage)
        : computedAvg,
  };
}
