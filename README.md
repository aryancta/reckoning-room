# Reckoning Room

Stress-test your product idea against a panel of evidence-grounded AI users before you build a single screen.

Paste an idea in plain language, optionally name a target audience, and hit Convene. The room assembles five distinct AI user personas who each react in character: what they would love, where they get confused, the one objection that would stop them paying, and a willingness-to-use score. Then it synthesizes the panel into a single verdict (build, refine, or rethink), surfaces the three riskiest assumptions your idea depends on, and hands you one concrete test to run with real people next.

We built it for World Product Day: Everyone Ships Now. The whole point of the hackathon is to ship fast with AI but keep the feedback loop alive. Reckoning Room is the front of that loop: red-team the idea before you write code, then go measure what you shipped.

![Request flow](./public/architecture.svg)

## The 60-second demo

1. Land on the room. The idea field is already filled with a real example (a voice-driven salon booking app), so you can click Convene in two seconds.
2. The panel assembles, persona by persona, like a focus group walking in. Each one delivers a sharp, opinionated reaction and a willingness score.
3. The screen resolves into one verdict, the three riskiest assumptions highlighted, and a single real-world test to run next.
4. Share the verdict card with #EveryoneShipsNow.

## Why a red-team and not a hype machine

The research on synthetic users is consistent: they are good at surfacing objections and comprehension gaps, and unreliable as success predictors. So we deliberately do not output a fake success score. We output assumptions to validate and a real test to run. Every persona claim is tagged with its reasoning basis (stated need, behavioral pattern, market analog, demographic inference, psychographic read) so you can see how strong the evidence behind it actually is. The honest framing is the product, not a disclaimer bolted on after.

## Quick start

Requirements: Node 18.18+ (we develop on Node 22).

```bash
npm install
npm run dev
```

Open http://localhost:3000. The app runs immediately in demo mode with a seeded panel, so you can click around with no keys at all.

To run a live panel against your own idea, open Settings and paste a free Google Gemini key. Nothing else is required.

### Run with Docker

```bash
docker build -t app .
docker run -p 3000:3000 app
```

Then open http://localhost:3000.

## API keys

The app uses free-tier friendly APIs and degrades gracefully when keys are missing.

- **Google Gemini (free tier):** generates the panel of AI users. Get a key at https://aistudio.google.com/apikey. No credit card needed.
- **Anthropic Claude (optional):** if set, the verdict and risky-assumptions synthesis uses Claude for sharper strategic output. Leave it blank and the synthesis runs on Gemini instead.

Keys live in your browser localStorage under `reckoning_room_api_keys`. They are sent to our API route only as a request header so the route can call the model provider on your behalf. We never log them and never store them on the server. Without a Gemini key, the room shows a tailored demo panel and a small banner inviting you to add one.

## Tech stack

- Next.js 14 (App Router) with TypeScript
- Tailwind CSS with a custom shadcn-style component layer (Button, Card, Badge, Dialog, Toast, and friends, hand-built so there is no heavy runtime)
- A single Node serverless route (`/api/convene`) that fans out persona calls and runs the synthesis
- Gemini 2.5 Flash for persona generation, Claude Sonnet or Gemini for synthesis
- lucide-react for icons
- Deployable on Vercel or any Node host; ships a Docker standalone image

## Architecture

The flow is intentionally thin. There is no database and no login, because Shippedness matters more than backend ceremony for a tool like this.

- **Client (`components/room/reckoning.tsx`)** holds the form state, reads keys from localStorage, posts to the API, and drives the theatrical reveal. Personas appear one at a time, then the verdict resolves.
- **API route (`app/api/convene/route.ts`)** reads the user keys from `x-user-gemini-key` and `x-user-anthropic-key` headers, validates the input, and orchestrates generation. If there is no key it returns a seeded demo panel. If a live call fails (bad key, rate limit, network) it falls back to the demo panel so a live demo never breaks.
- **Persona generation (`lib/llm.ts` + `lib/prompts.ts`)** fans out one Gemini call per persona in parallel. Each call is pinned to a distinct archetype with a different stance, and the prompt forces at least one hard objection per persona so the panel never reads samey or sycophantic.
- **Synthesis** runs once, on the stronger reasoning model when a Claude key is present, otherwise on Gemini. It returns the verdict, three risky assumptions, and one next test.
- **Seed layer (`lib/seed.ts`)** holds a hand-written canonical panel for the example idea plus an idea-aware generator for everything else, which is what keeps demo mode looking populated and tailored.

The panel lens (Balanced, Skeptics, Early adopters) reweights both which archetypes show up and how generous their willingness scores are, so you can match the red-team to your real market.

## Project layout

```
app/
  api/convene/route.ts   orchestrates persona + synthesis, handles fallbacks
  page.tsx               the room (hero + the core flow)
  about/page.tsx         how it works, reasoning bases, research backing
  settings/page.tsx      API key panel (localStorage only)
  layout.tsx             shell, theme, header, footer
components/
  room/                  idea form, persona cards, verdict, share card
  ui/                    the shadcn-style primitives
  site/                  header, footer, logo, theme toggle
lib/
  llm.ts                 Gemini + Anthropic clients, JSON coercion
  prompts.ts             persona and synthesis prompt design
  seed.ts                canonical + generated demo panels
  storage.ts             localStorage key handling
  types.ts               shared data model
```

## Credits

Built by Aryan Choudhary for Mind the Product's World Product Day: Everyone Ships Now.

The design follows guidance from a few sources we leaned on: Cognizant's writeup on synthetic users (use them to red-team, not to predict), the ICSOB 2025 study on active personas for synthetic user feedback, a 2025 practitioner guide on fast idea validation, and Pendo's introduction of Novus, which framed the analytics-drift problem this app sits in front of. Links are on the How it works page.
