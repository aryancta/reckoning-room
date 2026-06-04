"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Reckoning Room error boundary:", error.message);
  }, [error]);

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="font-serif text-2xl font-semibold">
        The room hit a snag.
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        Something broke while assembling the panel. Try again, and if it keeps
        happening, check your API key in Settings.
      </p>
      <Button onClick={reset} className="mt-6">
        <RotateCcw className="h-4 w-4" />
        Try again
      </Button>
    </div>
  );
}
