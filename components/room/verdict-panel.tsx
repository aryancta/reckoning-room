import {
  CheckCircle2,
  Wrench,
  RotateCcw,
  AlertTriangle,
  FlaskConical,
  Share2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Verdict, VerdictDecision } from "@/lib/types";
import { cn } from "@/lib/utils";

const DECISION_META: Record<
  VerdictDecision,
  { label: string; icon: React.ReactNode; ring: string; chip: string; bar: string }
> = {
  build: {
    label: "Build",
    icon: <CheckCircle2 className="h-6 w-6" />,
    ring: "from-emerald-500/20 to-emerald-500/0 ring-emerald-500/40",
    chip: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
  refine: {
    label: "Refine",
    icon: <Wrench className="h-6 w-6" />,
    ring: "from-amber-500/20 to-amber-500/0 ring-amber-500/40",
    chip: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  rethink: {
    label: "Rethink",
    icon: <RotateCcw className="h-6 w-6" />,
    ring: "from-destructive/20 to-destructive/0 ring-destructive/40",
    chip: "bg-destructive/15 text-destructive",
    bar: "bg-destructive",
  },
};

export function VerdictPanel({
  verdict,
  onShare,
}: {
  verdict: Verdict;
  onShare: () => void;
}) {
  const meta = DECISION_META[verdict.decision];

  return (
    <div className="space-y-6">
      <Card
        className={cn(
          "overflow-hidden bg-gradient-to-br ring-1 ring-inset",
          meta.ring
        )}
      >
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl",
                    meta.chip
                  )}
                >
                  {meta.icon}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Panel verdict
                  </p>
                  <p className="font-serif text-3xl font-semibold leading-none">
                    {meta.label}
                  </p>
                </div>
              </div>
              <h3 className="text-balance text-xl font-semibold">
                {verdict.headline}
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {verdict.rationale}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 md:items-end">
              <div className="text-right">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  Panel willingness
                </p>
                <p className="font-serif text-4xl font-semibold tabular-nums">
                  {verdict.panelAverage}
                  <span className="text-lg text-muted-foreground"> / 100</span>
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={onShare}>
                <Share2 className="h-4 w-4" />
                Share verdict
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h4 className="font-semibold">The three riskiest assumptions</h4>
            </div>
            <ol className="space-y-4">
              {verdict.riskyAssumptions.map((risk, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold tabular-nums">
                    {i + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="font-medium leading-snug">{risk.assumption}</p>
                    <p className="text-sm text-muted-foreground">{risk.why}</p>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardContent className="flex h-full flex-col p-6">
            <div className="mb-3 flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-primary" />
              <h4 className="font-semibold">Run this next, with real people</h4>
            </div>
            <Badge variant="accent" className="mb-3 w-fit">
              {verdict.nextTest.type}
            </Badge>
            <p className="font-medium">{verdict.nextTest.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {verdict.nextTest.description}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Synthetic personas red-team your assumptions. They supplement real
              user research, they do not replace it.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
