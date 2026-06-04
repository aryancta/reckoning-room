import { NextRequest, NextResponse } from "next/server";
import { generatePanelLive, synthesizeVerdictLive } from "@/lib/llm";
import { buildDemoResult, SEED_RESULT, EXAMPLE_IDEA } from "@/lib/seed";
import type { PanelLens, ReckoningResult } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function pickDemo(idea: string, audience: string, lens: PanelLens): ReckoningResult {
  const isExample =
    idea.trim().toLowerCase() === EXAMPLE_IDEA.trim().toLowerCase();
  if (isExample && lens === "balanced") {
    return { ...SEED_RESULT, audience: audience.trim() || SEED_RESULT.audience };
  }
  return buildDemoResult(idea, audience, lens);
}

export async function POST(req: NextRequest) {
  let body: { idea?: string; audience?: string; lens?: PanelLens };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const idea = (body.idea ?? "").toString().trim();
  const audience = (body.audience ?? "").toString().trim();
  const lensRaw = (body.lens ?? "balanced").toString();
  const lens: PanelLens =
    lensRaw === "skeptics" || lensRaw === "early-adopters"
      ? (lensRaw as PanelLens)
      : "balanced";

  if (!idea || idea.length < 8) {
    return NextResponse.json(
      { error: "Describe your idea in a sentence or two so the panel has something to react to." },
      { status: 400 }
    );
  }
  if (idea.length > 1200) {
    return NextResponse.json(
      { error: "That idea is long. Trim it to a couple of sentences and try again." },
      { status: 400 }
    );
  }

  const geminiKey =
    req.headers.get("x-user-gemini-key")?.trim() ||
    process.env.GEMINI_API_KEY?.trim() ||
    "";
  const anthropicKey =
    req.headers.get("x-user-anthropic-key")?.trim() ||
    process.env.ANTHROPIC_API_KEY?.trim() ||
    "";

  // No persona key: serve a tailored demo panel so the room is never empty.
  if (!geminiKey) {
    return NextResponse.json({
      result: pickDemo(idea, audience, lens),
      degraded: true,
      reason: "no-key",
    });
  }

  try {
    const personas = await generatePanelLive(idea, audience, lens, geminiKey);

    let verdict;
    let synthesisModel = anthropicKey ? "claude-sonnet" : "gemini-2.5-flash";
    try {
      verdict = await synthesizeVerdictLive(idea, audience, personas, lens, {
        anthropicKey: anthropicKey || undefined,
        geminiKey,
      });
    } catch (synthErr) {
      // Personas succeeded but synthesis failed: borrow the seed verdict shape
      // computed from the live panel so the user still gets a decision.
      const demo = buildDemoResult(idea, audience, lens);
      verdict = {
        ...demo.verdict,
        panelAverage: Math.round(
          personas.reduce((s, p) => s + p.willingnessToUse, 0) /
            Math.max(1, personas.length)
        ),
      };
      synthesisModel = "seed-fallback";
    }

    const result: ReckoningResult = {
      idea,
      audience,
      lens,
      personas,
      verdict,
      meta: {
        mode: "live",
        personaModel: "gemini-2.5-flash",
        synthesisModel,
        generatedAt: new Date().toISOString(),
      },
    };
    return NextResponse.json({ result, degraded: false });
  } catch (err) {
    // Live generation failed entirely (bad key, rate limit, network). Fall back
    // to the demo panel so the demo never breaks.
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({
      result: pickDemo(idea, audience, lens),
      degraded: true,
      reason: "live-failed",
      detail: message,
    });
  }
}
