import { Card, CardContent } from "@/components/ui/card";

export function PersonaSkeleton({ seatLabel }: { seatLabel: string }) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-3">
          <div className="skeleton-shimmer h-12 w-12 rounded-full bg-muted" />
          <div className="flex-1 space-y-2">
            <div className="skeleton-shimmer h-3 w-2/3 rounded bg-muted" />
            <div className="skeleton-shimmer h-2.5 w-1/3 rounded bg-muted" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="skeleton-shimmer h-2.5 w-full rounded bg-muted" />
          <div className="skeleton-shimmer h-2.5 w-5/6 rounded bg-muted" />
        </div>
        <div className="skeleton-shimmer h-2 w-full rounded-full bg-muted" />
        <div className="space-y-2">
          <div className="skeleton-shimmer h-2.5 w-full rounded bg-muted" />
          <div className="skeleton-shimmer h-2.5 w-4/5 rounded bg-muted" />
          <div className="skeleton-shimmer h-2.5 w-3/4 rounded bg-muted" />
        </div>
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          {seatLabel}
        </p>
      </CardContent>
    </Card>
  );
}
