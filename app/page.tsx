import Link from "next/link";
import { ShieldCheck, Zap, Eye } from "lucide-react";
import { Reckoning } from "@/components/room/reckoning";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div className="room-grid">
      <section className="container pt-14 md:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="accent" className="mb-5">
            World Product Day: Everyone Ships Now
          </Badge>
          <h1 className="text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Stress-test your idea before you build a single screen.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted-foreground">
            Paste an idea, convene a panel of evidence-grounded AI users, and get
            sharp objections, confusion points, and a build / refine / rethink
            verdict in under a minute. It red-teams your assumptions, it does not
            predict success.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" /> Under 60 seconds
            </span>
            <span className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-primary" /> Every claim shows its
              reasoning
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> No login, no setup
            </span>
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <Reckoning />
        </div>
      </section>

      <section className="border-t border-border/60 bg-background/60">
        <div className="container py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-serif text-2xl font-semibold md:text-3xl">
              Why a red-team, not a hype machine
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
              Synthetic users are great at surfacing objections and comprehension
              gaps, and unreliable as success predictors. We built around what
              they are actually good for.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <FeatureBlock
                title="Distinct voices, real objections"
                body="The prompts force each persona into a different stance and require at least one hard dealbreaker. No five-way chorus of yes."
              />
              <FeatureBlock
                title="Assumptions, not predictions"
                body="You leave with the three riskiest assumptions your idea depends on and one concrete test to run with real humans next."
              />
              <FeatureBlock
                title="Honest by design"
                body="Every persona claim is tagged with its reasoning basis so you can see when it is a stated need versus a demographic guess."
              />
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/about"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Read how the panel is built and why it stays honest
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
