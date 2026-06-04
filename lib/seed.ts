import type { PanelLens, Persona, ReckoningResult, Verdict } from "./types";

export const EXAMPLE_IDEA =
  "An app that books salon appointments by voice, so owners can manage their calendar hands-free while they work.";

export const EXAMPLE_AUDIENCE = "Independent salon and barbershop owners";

export const AUDIENCE_SUGGESTIONS = [
  "Independent salon and barbershop owners",
  "Busy parents juggling kids and work",
  "Early-career product managers",
  "Freelance designers and consultants",
  "Small-business retail staff",
  "University students on a budget",
];

export const IDEA_SUGGESTIONS = [
  "An app that books salon appointments by voice, so owners can manage their calendar hands-free while they work.",
  "A browser extension that turns any article into a 5-question quiz to help students study.",
  "A tool that drafts polite rent-negotiation emails for tenants using local market data.",
  "A shared grocery list that auto-splits costs between roommates and reminds whoever is closest to the store.",
];

// Canonical hand-written panel for the example idea. Used on first load so the
// room never looks empty, and as the demo response when no key is present.
export const SEED_RESULT: ReckoningResult = {
  idea: EXAMPLE_IDEA,
  audience: EXAMPLE_AUDIENCE,
  lens: "balanced",
  personas: [
    {
      id: "p-marisol",
      name: "Marisol Reyes",
      archetype: "Owner-operator, hands always busy",
      background:
        "Runs a three-chair salon in San Diego. Cuts hair eight hours a day and answers the desk phone between clients.",
      motivation:
        "Stop losing bookings to voicemail and stop touching a greasy phone screen mid-cut.",
      loves: {
        text: "Booking without putting down the scissors is the dream. If a client calls and I can just say 'book Tuesday at 3', that saves me ten interruptions a day.",
        basis: "stated-need",
      },
      confusion: {
        text: "I do not get whether it answers calls for me or whether I am the one talking to it. Those are very different products.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "If it mishears a name or a time in a loud salon, I have double-booked a real human. One bad slot and I stop trusting it.",
        basis: "behavioral-pattern",
      },
      willingnessToUse: 72,
      quote: "Save me from the phone, but do not double-book my chair.",
    },
    {
      id: "p-darnell",
      name: "Darnell Carter",
      archetype: "Skeptical barbershop veteran",
      background:
        "Owns a busy barbershop with four barbers. Tried two booking apps before and went back to a paper book.",
      motivation:
        "Wants fewer no-shows, but refuses to babysit yet another piece of software.",
      loves: {
        text: "Hands-free is genuinely new. Every other app made me stop and tap. Talking to it while I sweep up is the first thing that feels built for my floor.",
        basis: "market-analog",
      },
      confusion: {
        text: "Where does my existing calendar go? I have two years of regulars in another app and nobody explains the switch.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "Voice in a room with clippers buzzing and music going? I will believe the accuracy when I see it survive a Saturday rush, not a quiet demo.",
        basis: "psychographic",
      },
      willingnessToUse: 41,
      quote: "Show me a Saturday, not a quiet office demo.",
    },
    {
      id: "p-priya",
      name: "Priya Nair",
      archetype: "Tech-forward early adopter",
      background:
        "Solo stylist who runs her whole business from her phone and already uses voice assistants daily.",
      motivation:
        "Loves trying tools that make her look modern and save admin time at night.",
      loves: {
        text: "This fits how I already work. I talk to my phone constantly. Booking by voice between clients feels obvious in the best way.",
        basis: "psychographic",
      },
      confusion: {
        text: "Can my clients book by voice too, or is it only for me? The landing idea reads both ways.",
        basis: "stated-need",
      },
      objection: {
        text: "I would not pay more than my current calendar costs unless it also handles reminders and deposits. Voice alone is a feature, not a product.",
        basis: "market-analog",
      },
      willingnessToUse: 68,
      quote: "Voice alone is a feature. What is the rest of the product?",
    },
    {
      id: "p-helen",
      name: "Helen Whitcombe",
      archetype: "Cautious late majority",
      background:
        "Manages a long-standing salon with an older clientele. Not comfortable with anything that feels experimental in front of customers.",
      motivation:
        "Keep the front desk calm and predictable. Avoid anything that could embarrass her with a regular on the line.",
      loves: {
        text: "If it quietly takes a booking while I finish a blow-dry, fine. I like the idea of not making clients wait on hold.",
        basis: "stated-need",
      },
      confusion: {
        text: "I would worry I have to learn special commands. If it does not understand normal speech, it is just a fancier way to make mistakes.",
        basis: "demographic-inference",
      },
      objection: {
        text: "My regulars are in their sixties. If the app talks back to them in a robotic voice, they will hang up and call me annoyed.",
        basis: "demographic-inference",
      },
      willingnessToUse: 34,
      quote: "My regulars will hang up on a robot. Then they call me.",
    },
    {
      id: "p-theo",
      name: "Theo Lindqvist",
      archetype: "Operations-minded multi-location owner",
      background:
        "Owns three salon locations and thinks in spreadsheets, staff utilization, and conversion rates.",
      motivation:
        "Squeeze more booked hours out of each chair without hiring a receptionist per site.",
      loves: {
        text: "If this captures the calls that hit voicemail after hours, that is real recovered revenue I can measure. That is the pitch I care about.",
        basis: "market-analog",
      },
      confusion: {
        text: "How does it route across three locations? A voice booking is useless if it lands a client at the wrong shop.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "I need reporting. If I cannot see how many bookings voice captured versus lost, I cannot justify rolling it to three sites.",
        basis: "psychographic",
      },
      willingnessToUse: 57,
      quote: "Recovered after-hours bookings? Now show me the report.",
    },
  ],
  verdict: {
    decision: "refine",
    headline: "Real pain, fuzzy product boundary.",
    rationale:
      "The panel agrees the hands-free moment is genuinely novel and the after-hours booking loss is a wallet-level pain. The split is about what the product actually is: owner-side dictation or a customer-facing phone agent. Accuracy in a noisy room and migration from existing calendars are the trust gates that decide whether anyone pays.",
    riskyAssumptions: [
      {
        assumption: "Voice recognition stays accurate in a loud salon.",
        why: "Three of five personas raised noise or mishearing as the thing that would make them quit. A single double-booked chair erodes trust faster than the feature builds it.",
      },
      {
        assumption: "Owners will move their existing calendar and clients over.",
        why: "Veterans with years of regulars in another tool see migration, not setup, as the real cost. Nobody in the panel believed switching was free.",
      },
      {
        assumption: "Voice booking alone is worth paying for.",
        why: "The early adopter and the operator both reframed voice as one feature inside a larger booking product (reminders, deposits, reporting), not a standalone purchase.",
      },
    ],
    nextTest: {
      title: "Run a noisy-room accuracy test with five real owners",
      description:
        "Sit in five working salons during a busy hour and have owners dictate ten real bookings each. Log the misheard rate and watch their reaction to the first mistake. If accuracy holds above roughly 95 percent in noise and they shrug off one error, the core bet survives. If one mistake makes them reach for paper, refine the trust model before building anything else.",
      type: "Field accuracy test",
    },
    panelAverage: 54,
  },
  meta: {
    mode: "demo",
    personaModel: "seed-panel",
    synthesisModel: "seed-panel",
    generatedAt: "2026-06-04T00:00:00.000Z",
  },
};

type PersonaTemplate = Omit<Persona, "id">;

function lensIntro(lens: PanelLens): string {
  if (lens === "skeptics") return "Skeptic-weighted";
  if (lens === "early-adopters") return "Early-adopter-weighted";
  return "Balanced";
}

// Generic, idea-aware demo generator for any input other than the example.
// Keeps the room populated and tailored-feeling even with no API key.
export function buildDemoResult(
  idea: string,
  audience: string,
  lens: PanelLens
): ReckoningResult {
  const who = audience.trim() || "the target audience";
  const shortIdea = idea.trim().replace(/\.$/, "");

  const base: PersonaTemplate[] = [
    {
      name: "Jordan Ellis",
      archetype: "Pragmatic early adopter",
      background: `An engaged member of ${who} who tries new tools early and tells friends when something works.`,
      motivation: "Wants a small, real time-saver and is willing to tolerate rough edges to get it.",
      loves: {
        text: `The core promise is clear: "${shortIdea}" speaks to a moment I actually hit. The first time it works it will feel like magic.`,
        basis: "stated-need",
      },
      confusion: {
        text: "The first-run experience is unclear. I cannot tell what I do in the first thirty seconds or what success looks like.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "If setup takes longer than the problem it solves, I will close the tab before I ever see the payoff.",
        basis: "psychographic",
      },
      willingnessToUse: 71,
      quote: "Get me to the magic moment before I lose patience.",
    },
    {
      name: "Marcus Bauer",
      archetype: "Hard-nosed skeptic",
      background: `A long-time member of ${who} who has been burned by tools that overpromised and quietly died.`,
      motivation: "Will only adopt something that survives a real week of use without babysitting.",
      loves: {
        text: `I will give credit where it is due: framing it around ${who} is sharper than the generic tools I have abandoned.`,
        basis: "market-analog",
      },
      confusion: {
        text: "It is not obvious how this is different from what I already cobble together for free. The wedge is blurry.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "I have no reason to trust the output yet. Without proof it is reliable, this is a demo I admire and never pay for.",
        basis: "psychographic",
      },
      willingnessToUse: 33,
      quote: "Admire the demo, never open my wallet. Convince me otherwise.",
    },
    {
      name: "Aisha Rahman",
      archetype: "Value-conscious mainstream user",
      background: `A typical member of ${who} with a full plate and a low tolerance for fiddly software.`,
      motivation: "Wants the result without learning a new system or changing existing habits.",
      loves: {
        text: "If it slots into what I already do instead of asking me to start over, that is the whole game for me.",
        basis: "stated-need",
      },
      confusion: {
        text: "I am unsure who this is really for. The idea could mean three different products and I cannot tell which one I am getting.",
        basis: "demographic-inference",
      },
      objection: {
        text: "If it adds one more login and one more thing to check daily, the cost outweighs the benefit no matter how clever it is.",
        basis: "behavioral-pattern",
      },
      willingnessToUse: 48,
      quote: "Fit into my day or get out of it.",
    },
    {
      name: "Priya Venkatesh",
      archetype: "Outcome-driven power user",
      background: `A heavy-usage member of ${who} who measures everything and pushes tools to their limits.`,
      motivation: "Wants measurable results and depth once the basics are proven.",
      loves: {
        text: `The ceiling here is interesting. If "${shortIdea}" actually delivers, I would push it hard and pull others in with me.`,
        basis: "psychographic",
      },
      confusion: {
        text: "I cannot see how it handles my edge cases. Power users break the happy path on day one.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "Without a way to see results or export what it produces, I cannot justify making it part of my workflow.",
        basis: "market-analog",
      },
      willingnessToUse: 63,
      quote: "Prove the ceiling, not just the happy path.",
    },
    {
      name: "Helen Osei",
      archetype: "Cautious latecomer",
      background: `A risk-averse member of ${who} who waits until tools are obviously safe and simple before touching them.`,
      motivation: "Avoids embarrassment and disruption above all; predictability beats novelty.",
      loves: {
        text: "If it is quiet, dependable, and does not make me look foolish in front of others, I could warm to it over time.",
        basis: "demographic-inference",
      },
      confusion: {
        text: "New things make me nervous. If I cannot tell what happens when it gets something wrong, I assume the worst.",
        basis: "psychographic",
      },
      objection: {
        text: "The moment it does something unexpected in front of someone who matters to me, I stop using it for good.",
        basis: "demographic-inference",
      },
      willingnessToUse: 29,
      quote: "One embarrassing moment and I am gone.",
    },
    {
      name: "Sam Okafor",
      archetype: "Budget-minded decision maker",
      background: `Someone in ${who} who controls spend and weighs every subscription against a real budget.`,
      motivation: "Wants a clear return before committing money or rolling a tool out to others.",
      loves: {
        text: "If this clearly recovers time or money I am currently losing, the pitch writes itself for me.",
        basis: "market-analog",
      },
      confusion: {
        text: "I cannot tell what tier I need or what it costs at scale. Unclear pricing reads as a future surprise bill.",
        basis: "behavioral-pattern",
      },
      objection: {
        text: "Without a number I can defend, I cannot approve it. Cool is not a budget line.",
        basis: "psychographic",
      },
      willingnessToUse: 45,
      quote: "Cool is not a budget line. Give me a number.",
    },
  ];

  // Lens reweights both selection order and willingness scores.
  let ordered = [...base];
  if (lens === "skeptics") {
    ordered.sort((a, b) => a.willingnessToUse - b.willingnessToUse);
  } else if (lens === "early-adopters") {
    ordered.sort((a, b) => b.willingnessToUse - a.willingnessToUse);
  }

  const count = lens === "balanced" ? 5 : 5;
  const personas: Persona[] = ordered.slice(0, count).map((t, i) => {
    let willingness = t.willingnessToUse;
    if (lens === "skeptics") willingness = Math.max(8, willingness - 12);
    if (lens === "early-adopters") willingness = Math.min(94, willingness + 10);
    return {
      ...t,
      willingnessToUse: willingness,
      id: `demo-${i}-${t.name.toLowerCase().replace(/[^a-z]/g, "")}`,
    };
  });

  const avg = Math.round(
    personas.reduce((s, p) => s + p.willingnessToUse, 0) / personas.length
  );

  let decision: Verdict["decision"] = "refine";
  if (avg >= 66) decision = "build";
  else if (avg < 42) decision = "rethink";

  const headlineByDecision: Record<Verdict["decision"], string> = {
    build: "Strong pull, sharpen the wedge.",
    refine: "Real signal, unclear boundaries.",
    rethink: "Interest is thin where it counts.",
  };

  const verdict: Verdict = {
    decision,
    headline: headlineByDecision[decision],
    rationale:
      `${lensIntro(lens)} panel reaction to "${shortIdea}" for ${who}. ` +
      "The pattern is consistent: people grasp the promise but stumble on the first-run experience, the difference from what they already use, and proof that it is reliable. The willingness scores split along adoption appetite, which means the idea has a real audience but a narrow trust gate to clear first.",
    riskyAssumptions: [
      {
        assumption: `That ${who} feel this problem strongly enough to change their current habit.`,
        why: "Several personas already have a workaround. The idea has to beat 'good enough' to win switching effort, not just exist.",
      },
      {
        assumption: "That the first-run experience makes the value obvious fast.",
        why: "Multiple voices could not tell what to do first or what success looks like. Confusion at minute one quietly kills adoption.",
      },
      {
        assumption: "That people will trust and pay for the output.",
        why: "Skeptical and budget-minded personas withheld money until they saw proof of reliability and a defensible price.",
      },
    ],
    nextTest: {
      title: "Run five problem-interviews before building anything",
      description:
        `Talk to five real members of ${who}. Do not pitch. Ask how they handle this today, what they last tried, and what made them quit it. ` +
        "If three of five describe the exact pain unprompted and show a real workaround, the demand is real and you can prototype the first-run flow. If they shrug, the idea needs a sharper wedge before any code.",
      type: "Problem interviews",
    },
    panelAverage: avg,
  };

  return {
    idea: idea.trim(),
    audience: audience.trim(),
    lens,
    personas,
    verdict,
    meta: {
      mode: "demo",
      personaModel: "seed-panel",
      synthesisModel: "seed-panel",
      generatedAt: new Date().toISOString(),
    },
  };
}
