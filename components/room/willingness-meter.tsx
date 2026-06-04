import { cn } from "@/lib/utils";

function toneFor(score: number) {
  if (score >= 66)
    return { bar: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", label: "High" };
  if (score >= 42)
    return { bar: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", label: "Mixed" };
  return { bar: "bg-destructive", text: "text-destructive", label: "Low" };
}

export function WillingnessMeter({
  score,
  className,
}: {
  score: number;
  className?: string;
}) {
  const tone = toneFor(score);
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">
          Willingness to use
        </span>
        <span className={cn("font-semibold tabular-nums", tone.text)}>
          {score} / 100 - {tone.label}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className={cn("h-full rounded-full transition-all duration-700", tone.bar)}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
