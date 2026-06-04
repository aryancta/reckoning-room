"use client";

import * as React from "react";
import {
  Sparkles,
  Users,
  Shuffle,
  Info,
  KeyRound,
  Loader2,
  Gavel,
} from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { PersonaCard } from "./persona-card";
import { PersonaSkeleton } from "./persona-skeleton";
import { VerdictPanel } from "./verdict-panel";
import { ShareCard } from "./share-card";
import { useApiKeys, keyHeaders } from "@/lib/storage";
import {
  AUDIENCE_SUGGESTIONS,
  EXAMPLE_AUDIENCE,
  EXAMPLE_IDEA,
  IDEA_SUGGESTIONS,
  SEED_RESULT,
} from "@/lib/seed";
import type { PanelLens, ReckoningResult } from "@/lib/types";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "revealing" | "done" | "error";

const LENSES: { value: PanelLens; label: string; hint: string }[] = [
  { value: "balanced", label: "Balanced", hint: "A spread of adoption appetites" },
  { value: "skeptics", label: "Skeptics", hint: "Weight the room toward hard sells" },
  {
    value: "early-adopters",
    label: "Early adopters",
    hint: "Weight toward enthusiasts",
  },
];

const SEAT_COUNT = 5;

export function Reckoning() {
  const { toast } = useToast();
  const { keys, hydrated } = useApiKeys();

  const [idea, setIdea] = React.useState(EXAMPLE_IDEA);
  const [audience, setAudience] = React.useState(EXAMPLE_AUDIENCE);
  const [lens, setLens] = React.useState<PanelLens>("balanced");

  const [status, setStatus] = React.useState<Status>("idle");
  const [result, setResult] = React.useState<ReckoningResult>(SEED_RESULT);
  const [revealCount, setRevealCount] = React.useState(SEAT_COUNT);
  const [verdictVisible, setVerdictVisible] = React.useState(true);
  const [degradedReason, setDegradedReason] = React.useState<string | null>(
    "seed"
  );
  const [error, setError] = React.useState<string | null>(null);
  const [shareOpen, setShareOpen] = React.useState(false);
  const [shuffleIndex, setShuffleIndex] = React.useState(0);

  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  const resultsRef = React.useRef<HTMLDivElement>(null);

  const hasLiveKey = hydrated && keys.gemini.trim().length > 0;

  const clearTimers = React.useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  }, []);

  React.useEffect(() => () => clearTimers(), [clearTimers]);

  function revealSequence(data: ReckoningResult) {
    clearTimers();
    setRevealCount(0);
    setVerdictVisible(false);
    setStatus("revealing");
    const stagger = 620;
    data.personas.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => setRevealCount(i + 1), stagger * (i + 1))
      );
    });
    const afterPersonas = stagger * (data.personas.length + 1);
    timers.current.push(
      setTimeout(() => {
        setVerdictVisible(true);
        setStatus("done");
      }, afterPersonas + 500)
    );
  }

  async function convene() {
    const trimmed = idea.trim();
    if (trimmed.length < 8) {
      setError(
        "Give the panel something to chew on: describe your idea in a sentence or two."
      );
      toast({
        title: "Add a bit more detail",
        description: "Describe the idea in a sentence or two.",
        variant: "warning",
      });
      return;
    }
    setError(null);
    clearTimers();
    setStatus("loading");
    setRevealCount(0);
    setVerdictVisible(false);

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    try {
      const res = await fetch("/api/convene", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...keyHeaders(keys),
        },
        body: JSON.stringify({ idea: trimmed, audience: audience.trim(), lens }),
      });

      const payload = await res.json();

      if (!res.ok) {
        setStatus("error");
        setError(payload?.error ?? "Something went wrong assembling the panel.");
        toast({
          title: "Could not convene the panel",
          description: payload?.error ?? "Please try again.",
          variant: "error",
        });
        return;
      }

      const data = payload.result as ReckoningResult;
      setResult(data);
      setDegradedReason(payload.degraded ? payload.reason ?? "demo" : null);

      if (payload.degraded && payload.reason === "live-failed") {
        toast({
          title: "Live panel unavailable, showing a demo panel",
          description: "Check your API key in Settings, then try again.",
          variant: "warning",
        });
      } else if (data.meta.mode === "live") {
        toast({
          title: "Live panel assembled",
          description: `${data.personas.length} AI users reacted to your idea.`,
          variant: "success",
        });
      }

      revealSequence(data);
    } catch (err) {
      setStatus("error");
      const message =
        err instanceof Error ? err.message : "Network error. Please try again.";
      setError(message);
      toast({
        title: "Network error",
        description: "Could not reach the panel. Please try again.",
        variant: "error",
      });
    }
  }

  function shuffleIdea() {
    const next = (shuffleIndex + 1) % IDEA_SUGGESTIONS.length;
    setShuffleIndex(next);
    setIdea(IDEA_SUGGESTIONS[next]);
  }

  const busy = status === "loading" || status === "revealing";
  const showResults = status !== "idle" || result.personas.length > 0;

  return (
    <div className="space-y-10">
      <Card className="glow-ring">
        <CardContent className="p-6 md:p-8">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="idea" className="text-base">
                  Your product idea
                </Label>
                <button
                  type="button"
                  onClick={shuffleIdea}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Try an example
                </button>
              </div>
              <Textarea
                id="idea"
                name="idea"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Describe your idea in plain language. For example: an app that books salon appointments by voice."
                className="min-h-[110px] resize-none text-base"
                maxLength={1200}
                disabled={busy}
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="audience">Target audience (optional)</Label>
                <Input
                  id="audience"
                  name="audience"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="Who is this for?"
                  disabled={busy}
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {AUDIENCE_SUGGESTIONS.slice(0, 4).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setAudience(s)}
                      disabled={busy}
                      className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tune the panel</Label>
                <div className="grid grid-cols-3 gap-2">
                  {LENSES.map((l) => (
                    <button
                      key={l.value}
                      type="button"
                      onClick={() => setLens(l.value)}
                      disabled={busy}
                      title={l.hint}
                      className={cn(
                        "rounded-lg border px-2 py-2 text-xs font-medium transition-all disabled:opacity-50",
                        lens === l.value
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
                <p className="pt-1 text-xs text-muted-foreground">
                  {LENSES.find((l) => l.value === lens)?.hint}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                onClick={convene}
                size="lg"
                disabled={busy}
                className="w-full sm:w-auto"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Convening the panel
                  </>
                ) : (
                  <>
                    <Gavel className="h-5 w-5" />
                    Convene the panel
                  </>
                )}
              </Button>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {SEAT_COUNT} AI users assemble and react in seconds
              </p>
            </div>

            {error ? (
              <p className="text-sm font-medium text-destructive">{error}</p>
            ) : null}

            {hydrated && !hasLiveKey ? (
              <div className="flex flex-col gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
                  <Info className="h-4 w-4 shrink-0" />
                  Demo mode: showing a seeded panel. Add a free Gemini key for a
                  live panel reacting to your exact idea.
                </span>
                <Link
                  href="/settings"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "shrink-0 border-amber-500/40"
                  )}
                >
                  <KeyRound className="h-4 w-4" />
                  Add key
                </Link>
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <div ref={resultsRef} className="scroll-mt-24">
        {showResults ? (
          <div className="space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="font-serif text-2xl font-semibold">
                  {status === "loading"
                    ? "Assembling the panel..."
                    : "The panel"}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {degradedReason && status !== "loading" ? (
                  <Badge variant="warning">Demo panel</Badge>
                ) : null}
                {result.meta.mode === "live" && !degradedReason ? (
                  <Badge variant="success">Live panel</Badge>
                ) : null}
                <Badge variant="secondary">
                  {LENSES.find((l) => l.value === result.lens)?.label} lens
                </Badge>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {status === "loading"
                ? Array.from({ length: SEAT_COUNT }).map((_, i) => (
                    <PersonaSkeleton key={i} seatLabel={`Seat ${i + 1}`} />
                  ))
                : result.personas.map((persona, i) =>
                    i < revealCount ? (
                      <PersonaCard
                        key={persona.id}
                        persona={persona}
                        index={i}
                        style={{ animationDelay: "0ms" }}
                      />
                    ) : (
                      <PersonaSkeleton
                        key={persona.id}
                        seatLabel={`Seat ${i + 1}`}
                      />
                    )
                  )}
            </div>

            {status === "revealing" && revealCount >= result.personas.length ? (
              <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Synthesizing the verdict...
              </div>
            ) : null}

            {verdictVisible ? (
              <div className="animate-fade-in-up space-y-4 pt-2">
                <div className="flex items-center gap-2">
                  <Gavel className="h-5 w-5 text-primary" />
                  <h2 className="font-serif text-2xl font-semibold">
                    The reckoning
                  </h2>
                </div>
                <VerdictPanel
                  verdict={result.verdict}
                  onShare={() => setShareOpen(true)}
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <ShareCard
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        result={result}
      />
    </div>
  );
}
