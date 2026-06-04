import { Heart, HelpCircle, Ban, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { WillingnessMeter } from "./willingness-meter";
import { BasisTag } from "./basis-tag";
import type { Persona } from "@/lib/types";
import { cn } from "@/lib/utils";

const AVATAR_TONES = [
  "bg-rose-500/15 text-rose-600 dark:text-rose-300",
  "bg-sky-500/15 text-sky-600 dark:text-sky-300",
  "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  "bg-violet-500/15 text-violet-600 dark:text-violet-300",
  "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  "bg-teal-500/15 text-teal-600 dark:text-teal-300",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function toneFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_TONES[h % AVATAR_TONES.length];
}

export function PersonaCard({
  persona,
  index,
  style,
}: {
  persona: Persona;
  index: number;
  style?: React.CSSProperties;
}) {
  return (
    <Card
      className="animate-fade-in-up opacity-0 glow-ring"
      style={style}
    >
      <CardContent className="flex h-full flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold",
              toneFor(persona.name)
            )}
            aria-hidden="true"
          >
            {initials(persona.name)}
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-semibold leading-tight">
              {persona.name}
            </h3>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              {persona.archetype}
            </p>
          </div>
        </div>

        <div className="space-y-1.5 text-sm text-muted-foreground">
          <p>{persona.background}</p>
          <p>
            <span className="font-medium text-foreground">Wants: </span>
            {persona.motivation}
          </p>
        </div>

        <WillingnessMeter score={persona.willingnessToUse} />

        <div className="space-y-3 text-sm">
          <ClaimRow
            icon={<Heart className="h-4 w-4 text-emerald-500" />}
            label="Loves"
            text={persona.loves.text}
            basis={persona.loves.basis}
          />
          <ClaimRow
            icon={<HelpCircle className="h-4 w-4 text-amber-500" />}
            label="Gets confused"
            text={persona.confusion.text}
            basis={persona.confusion.basis}
          />
          <ClaimRow
            icon={<Ban className="h-4 w-4 text-destructive" />}
            label="Dealbreaker"
            text={persona.objection.text}
            basis={persona.objection.basis}
          />
        </div>

        {persona.quote ? (
          <div className="mt-auto flex items-start gap-2 rounded-lg border border-dashed border-border bg-muted/50 p-3">
            <Quote className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-sm font-medium italic text-foreground">
              {persona.quote}
            </p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function ClaimRow({
  icon,
  label,
  text,
  basis,
}: {
  icon: React.ReactNode;
  label: string;
  text: string;
  basis: import("@/lib/types").ReasoningBasis;
}) {
  return (
    <div className="flex gap-2.5">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-foreground">
            {label}
          </span>
          <BasisTag basis={basis} />
        </div>
        <p className="leading-snug text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
