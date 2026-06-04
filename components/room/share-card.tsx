"use client";

import * as React from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { useToast } from "@/components/ui/toast";
import type { ReckoningResult, VerdictDecision } from "@/lib/types";
import { cn } from "@/lib/utils";

const DECISION_LABEL: Record<VerdictDecision, string> = {
  build: "BUILD",
  refine: "REFINE",
  rethink: "RETHINK",
};

const DECISION_TONE: Record<VerdictDecision, string> = {
  build: "text-emerald-500",
  refine: "text-amber-500",
  rethink: "text-destructive",
};

function buildSummary(result: ReckoningResult): string {
  const lines = [
    `Reckoning Room verdict: ${DECISION_LABEL[result.verdict.decision]} (panel willingness ${result.verdict.panelAverage}/100)`,
    "",
    `Idea: ${result.idea}`,
    "",
    `Riskiest assumption to validate: ${result.verdict.riskyAssumptions[0]?.assumption ?? ""}`,
    `Next test: ${result.verdict.nextTest.title}`,
    "",
    "Red-teamed by a panel of AI users before writing a line of code. #EveryoneShipsNow",
  ];
  return lines.join("\n");
}

export function ShareCard({
  open,
  onClose,
  result,
}: {
  open: boolean;
  onClose: () => void;
  result: ReckoningResult;
}) {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);
  const summary = buildSummary(result);

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      toast({ title: "Copied to clipboard", variant: "success" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Could not copy",
        description: "Select the text and copy it manually.",
        variant: "error",
      });
    }
  }

  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    summary
  )}`;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Share your verdict"
      description="A clean summary you can post anywhere."
      className="max-w-md"
    >
      <div className="space-y-4">
        <div className="overflow-hidden rounded-xl border bg-gradient-to-br from-card to-secondary/40 p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Logo className="h-7 w-7" />
            <span className="font-serif text-sm font-semibold">
              Reckoning Room
            </span>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Panel verdict
          </p>
          <p
            className={cn(
              "font-serif text-4xl font-bold",
              DECISION_TONE[result.verdict.decision]
            )}
          >
            {DECISION_LABEL[result.verdict.decision]}
          </p>
          <p className="mt-1 text-sm font-medium">{result.verdict.headline}</p>
          <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
            {result.idea}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
            <span>{result.personas.length} AI panelists</span>
            <span className="font-semibold tabular-nums text-foreground">
              {result.verdict.panelAverage}/100 willingness
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={copy} className="flex-1">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy summary"}
          </Button>
          <a
            href={tweetUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
          >
            <ExternalLink className="h-4 w-4" />
            Post it
          </a>
        </div>
      </div>
    </Dialog>
  );
}
