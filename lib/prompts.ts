import type { PanelLens } from "./types";

export type ArchetypeSeed = {
  key: string;
  archetype: string;
  stance: string;
};

// Archetype pool. Distinct stances are enforced here so the panel never reads
// samey or sycophantic. Each persona must surface at least one hard objection.
const ARCHETYPES: ArchetypeSeed[] = [
  {
    key: "early-adopter",
    archetype: "Pragmatic early adopter",
    stance:
      "Tries new tools early, tolerant of rough edges, cares most about hitting the magic moment fast.",
  },
  {
    key: "skeptic",
    archetype: "Hard-nosed skeptic",
    stance:
      "Burned by tools that overpromised. Withholds trust and money until reliability is proven over real use.",
  },
  {
    key: "mainstream",
    archetype: "Value-conscious mainstream user",
    stance:
      "Busy, low tolerance for fiddly software, wants the result without learning a new system.",
  },
  {
    key: "power-user",
    archetype: "Outcome-driven power user",
    stance:
      "Measures everything, pushes tools to their limits, breaks the happy path on day one.",
  },
  {
    key: "latecomer",
    archetype: "Cautious latecomer",
    stance:
      "Risk-averse, fears embarrassment and disruption, values predictability over novelty.",
  },
  {
    key: "budget-holder",
    archetype: "Budget-minded decision maker",
    stance:
      "Controls spend, weighs every subscription against a defensible return before approving it.",
  },
];

export function selectArchetypes(lens: PanelLens): ArchetypeSeed[] {
  if (lens === "skeptics") {
    return [
      ARCHETYPES[1],
      ARCHETYPES[4],
      ARCHETYPES[5],
      ARCHETYPES[2],
      ARCHETYPES[3],
    ];
  }
  if (lens === "early-adopters") {
    return [
      ARCHETYPES[0],
      ARCHETYPES[3],
      ARCHETYPES[2],
      ARCHETYPES[5],
      ARCHETYPES[1],
    ];
  }
  return [
    ARCHETYPES[0],
    ARCHETYPES[1],
    ARCHETYPES[2],
    ARCHETYPES[3],
    ARCHETYPES[4],
  ];
}

const REASONING_VALUES =
  '"stated-need" | "behavioral-pattern" | "market-analog" | "demographic-inference" | "psychographic"';

export function personaPrompt(
  idea: string,
  audience: string,
  seed: ArchetypeSeed
): string {
  const who = audience.trim() || "a plausible target user for this idea";
  return `You are running a red-team focus group for a product idea. You are NOT predicting success. You are role-playing one realistic, opinionated potential user who pressure-tests the idea.

PRODUCT IDEA:
${idea}

TARGET AUDIENCE:
${who}

YOUR ROLE FOR THIS PERSONA:
- Archetype: ${seed.archetype}
- Stance: ${seed.stance}

Invent a specific, believable individual who fits this archetype and audience. Give them a real first and last name, a concrete background (job, context, one vivid detail), and a clear motivation. They must speak in a distinct first-person voice, not generic marketing language.

Rules:
- You MUST include exactly one hard objection that would genuinely stop this person from paying or adopting. Do not soften it. Do not be sycophantic.
- "loves" = what genuinely excites them about the idea.
- "confusion" = a real comprehension gap or ambiguity in the idea as stated.
- "objection" = the single dealbreaker.
- Each of loves/confusion/objection must include a "basis" describing the reasoning type behind the claim. basis is one of: ${REASONING_VALUES}.
- "willingnessToUse" is an integer 0-100 reflecting how likely THIS persona is to actually use it. Skeptics and latecomers should score low; early adopters higher. Be honest, not generous.
- "quote" is a punchy one-line in-character reaction, under 90 characters.

Return ONLY valid minified JSON, no markdown, with this exact shape:
{"name":string,"archetype":string,"background":string,"motivation":string,"loves":{"text":string,"basis":string},"confusion":{"text":string,"basis":string},"objection":{"text":string,"basis":string},"willingnessToUse":number,"quote":string}

Do not use the em dash character anywhere. Use a hyphen or colon instead.`;
}

export function synthesisPrompt(
  idea: string,
  audience: string,
  personasJson: string,
  lens: PanelLens
): string {
  const who = audience.trim() || "the target audience";
  return `You are a sharp, honest product strategist synthesizing a red-team panel. Your job is NOT to predict success. It is to tell a founder what to validate next.

PRODUCT IDEA:
${idea}

TARGET AUDIENCE:
${who}

PANEL LENS: ${lens}

PANEL REACTIONS (JSON):
${personasJson}

Read the panel and produce a single decisive synthesis. Be specific to THIS idea and these reactions. Do not hedge into vagueness.

Decide a verdict:
- "build" = strong, consistent pull and the trust gates look clearable.
- "refine" = real signal but unresolved boundaries, trust, or wedge problems.
- "rethink" = interest is thin where it matters or the core bet is shaky.

Then surface exactly THREE riskiest assumptions the idea depends on (the things that, if false, sink it), each with a one-sentence reason grounded in the panel. Finally propose exactly ONE concrete real-world test the founder should run with real humans next (a field test, interviews, a landing-page test, a prototype task), framed so AI personas supplement human research rather than replace it.

"panelAverage" is the integer average of the personas' willingnessToUse scores.

Return ONLY valid minified JSON, no markdown, with this exact shape:
{"decision":"build"|"refine"|"rethink","headline":string,"rationale":string,"riskyAssumptions":[{"assumption":string,"why":string},{"assumption":string,"why":string},{"assumption":string,"why":string}],"nextTest":{"title":string,"description":string,"type":string},"panelAverage":number}

headline must be under 60 characters. rationale is 2-4 sentences. Do not use the em dash character anywhere. Use a hyphen or colon instead.`;
}
