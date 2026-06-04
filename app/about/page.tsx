import Link from "next/link";
import {
  MessageSquareText,
  Gavel,
  FlaskConical,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { REASONING_LABELS } from "@/lib/types";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: <MessageSquareText className="h-5 w-5" />,
    title: "1. Convene the panel",
    body: "You paste an idea and optionally name a target audience. We assemble five distinct AI users, each with a different adoption stance, background, and motivation. They are generated in parallel so the room fills in seconds.",
  },
  {
    icon: <Gavel className="h-5 w-5" />,
    title: "2. Hear them out, then reckon",
    body: "Each persona reacts in character: what they love, where they get confused, and the single dealbreaker that would stop them paying, plus a willingness-to-use score. A synthesis step turns the panel into one verdict: build, refine, or rethink.",
  },
  {
    icon: <FlaskConical className="h-5 w-5" />,
    title: "3. Leave with a real test",
    body: "You get the three riskiest assumptions your idea depends on and one concrete experiment to run with real humans next. The personas red-team your thinking; they never replace talking to actual users.",
  },
];

const RESEARCH = [
  {
    title: "The Rise of Synthetic Users (Cognizant)",
    note: "Synthetic personas can be convincing but unreliable without governance. Use them to red-team assumptions, not as final decision support.",
    href: "https://www.cognizant.com/nl/en/insights/blog/articles/the-rise-of-synthetic-users",
  },
  {
    title: "Active Personas for Synthetic User Feedback (ICSOB 2025)",
    note: "Peer-reviewed support for turning static personas into generative agents that produce realistic on-demand feedback, while supplementing rather than replacing human research.",
    href: "https://www.researchgate.net/publication/397171441_Active_Personas_for_Synthetic_User_Feedback_A_Design_Science_Study",
  },
  {
    title: "Validate Ideas Fast with AI Synthetic Personas (2025)",
    note: "Best practice: start from a specific decision, constrain outputs, and treat personas as a tool for likely objections and comprehension issues, not conversion.",
    href: "https://www.influencers-time.com/validate-ideas-fast-with-ai-generated-synthetic-personas/",
  },
  {
    title: "Introducing Novus, the product agent (Pendo)",
    note: "Teams now ship faster than their understanding of what they shipped. Reckoning Room is the front end of that loop: validate before you build, then measure after you ship.",
    href: "https://www.pendo.io/pendo-blog/introducing-novus/",
  },
];

export default function AboutPage() {
  return (
    <div className="container max-w-4xl py-12 md:py-16">
      <Badge variant="accent" className="mb-4">
        How it works
      </Badge>
      <h1 className="text-balance font-serif text-4xl font-semibold tracking-tight md:text-5xl">
        A focus group that exists to poke holes.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Reckoning Room compresses the slowest, most-skipped step in shipping,
        validating an idea against users, into a 60-second structured red-team you
        run before writing any code.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {STEPS.map((s) => (
          <Card key={s.title}>
            <CardContent className="p-6">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {s.icon}
              </span>
              <h2 className="font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-semibold">
          Every claim shows its reasoning
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          To keep the panel honest, each thing a persona says is tagged with the
          kind of reasoning behind it. A stated need is stronger evidence than a
          demographic guess, and we want you to see the difference at a glance.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {Object.entries(REASONING_LABELS).map(([key, label]) => (
            <div
              key={key}
              className="flex items-center gap-3 rounded-lg border bg-card p-4"
            >
              <span className="rounded border border-border bg-muted px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                {label}
              </span>
              <span className="text-sm text-muted-foreground">
                {describeBasis(key)}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="font-serif text-2xl font-semibold">
            What this is built on
          </h2>
        </div>
        <p className="max-w-2xl text-muted-foreground">
          The design follows the research on synthetic users: useful for
          objections and comprehension gaps, risky as a success predictor. So we
          output assumptions to validate, never a fake success score.
        </p>
        <div className="mt-6 space-y-3">
          {RESEARCH.map((r) => (
            <a
              key={r.href}
              href={r.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary/50"
            >
              <div>
                <p className="font-medium group-hover:text-primary">{r.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.note}</p>
              </div>
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-xl border bg-gradient-to-br from-primary/10 to-accent/10 p-8 text-center">
        <h2 className="font-serif text-2xl font-semibold">
          Ship fast, but with feedback from day one.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Reckoning Room is the front of the loop: red-team the idea before you
          build. After you ship, tools like Novus keep your understanding of the
          product current as the code changes. Validate, build, measure, repeat.
        </p>
        <Link href="/" className={cn(buttonVariants(), "mt-6")}>
          <Gavel className="h-4 w-4" />
          Convene a panel
        </Link>
      </section>
    </div>
  );
}

function describeBasis(key: string): string {
  switch (key) {
    case "stated-need":
      return "The persona is reacting to a need the audience would say out loud.";
    case "behavioral-pattern":
      return "Inferred from how this kind of user actually behaves.";
    case "market-analog":
      return "Drawn from how similar products have been received.";
    case "demographic-inference":
      return "A guess based on who the user is, weaker evidence.";
    case "psychographic":
      return "Based on the user's attitudes and motivations.";
    default:
      return "";
  }
}
