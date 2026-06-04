import { REASONING_LABELS, type ReasoningBasis } from "@/lib/types";
import { cn } from "@/lib/utils";

export function BasisTag({
  basis,
  className,
}: {
  basis: ReasoningBasis;
  className?: string;
}) {
  return (
    <span
      title={`Reasoning basis: ${REASONING_LABELS[basis]}. This claim is a red-team inference, not a measured fact.`}
      className={cn(
        "inline-flex items-center rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
        className
      )}
    >
      {REASONING_LABELS[basis]}
    </span>
  );
}
