export type ReasoningBasis =
  | "stated-need"
  | "behavioral-pattern"
  | "market-analog"
  | "demographic-inference"
  | "psychographic";

export const REASONING_LABELS: Record<ReasoningBasis, string> = {
  "stated-need": "Stated need",
  "behavioral-pattern": "Behavioral pattern",
  "market-analog": "Market analog",
  "demographic-inference": "Demographic inference",
  psychographic: "Psychographic read",
};

export type PanelLens = "balanced" | "skeptics" | "early-adopters";

export type Claim = {
  text: string;
  basis: ReasoningBasis;
};

export type Persona = {
  id: string;
  name: string;
  archetype: string;
  background: string;
  motivation: string;
  loves: Claim;
  confusion: Claim;
  objection: Claim;
  willingnessToUse: number;
  quote: string;
};

export type RiskyAssumption = {
  assumption: string;
  why: string;
};

export type NextTest = {
  title: string;
  description: string;
  type: string;
};

export type VerdictDecision = "build" | "refine" | "rethink";

export type Verdict = {
  decision: VerdictDecision;
  headline: string;
  rationale: string;
  riskyAssumptions: RiskyAssumption[];
  nextTest: NextTest;
  panelAverage: number;
};

export type ReckoningMeta = {
  mode: "live" | "demo";
  personaModel: string;
  synthesisModel: string;
  generatedAt: string;
};

export type ReckoningResult = {
  idea: string;
  audience: string;
  lens: PanelLens;
  personas: Persona[];
  verdict: Verdict;
  meta: ReckoningMeta;
};
