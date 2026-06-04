import Link from "next/link";
import { Gavel } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-serif text-6xl font-semibold text-primary">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold">
        Nothing convenes here.
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        That page is not part of the room. Head back and red-team an idea
        instead.
      </p>
      <Link href="/" className={cn(buttonVariants(), "mt-6")}>
        <Gavel className="h-4 w-4" />
        Back to the room
      </Link>
    </div>
  );
}
