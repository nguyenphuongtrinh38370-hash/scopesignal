# ScopeSignal — Stop Doing Free Work

> **AWS Amplify "Amplify Your Ideas" hackathon · Category: #workplace-efficiency**

ScopeSignal is a scope-protection assistant for freelancers. When a client
asks for something new, the app compares the request against the original
contract, flags the work that falls outside the agreed scope, and turns it
into a change order — extra hours, a suggested price, a revised delivery
date — that the client can approve online, in one click.

**Live demo:** _not deployed yet — link will go here after Amplify deploy._

> ⚠️ **Honest status (2026-12-10):** this repo is a working local MVP
> scaffold. Classification is **rule-based and runs locally**; Amazon
> Bedrock is **not** connected yet, there is no Amplify backend yet, and
> data lives in the browser (localStorage). See `STATUS.md` for the full
> real-vs-placeholder list.

## The problem

Scope creep is the quiet tax on freelance work. A client hires you for a
five-page website. Then they want three more pages. Then a membership
system. Then a fourth redesign of the work you already delivered. Each
request sounds small. Added up, they can double the job — and freelancers
often absorb the cost rather than start an awkward conversation about money.

In a survey of 2,250 freelancers by iHire, 36.1% named unclear scope as
the biggest challenge in working with clients. ScopeSignal exists to make
that conversation easy instead of awkward: it shows the comparison — what
was agreed, what is new, what it costs — and lets the client approve it.

## Demo scenario

Original job: a **5-page website** (Home, About, Services, Portfolio,
Contact), 1 design revision included, delivery 2026-12-20. Then the
client asks for:

| Request | Classification | Extra hours |
|---|---|---|
| Change the text on the About page | In scope | 0 |
| Add 3 more pages (Blog, FAQ, Testimonials) | Out of scope | 12h |
| Add a membership system | New feature | 16h |
| 4th redesign of the homepage | Check contract | not priced yet |

**Change order: 28 extra hours × $35/h = $980, new delivery 2026-12-25.**
Verified by `npm run test:rules` — results in `docs/verification.md`.

## Tech stack

- **Frontend:** Next.js 15 (App Router) + TypeScript + React 19
- **Hosting / Auth / Data:** AWS Amplify Gen 3 _(backend not built yet —
  placeholders in `amplify/`)_
- **AI analysis:** Amazon Bedrock _(not connected yet — local rule-based
  classifier in `src/lib/classify.ts` stands in)_
- **Pricing:** pure functions in `src/lib/pricing.ts` (default $35/h,
  configurable per project)

## Run locally

```bash
# Requirements: Node.js 22.12+, npm 10+
npm install
npm run dev        # http://localhost:3000
```

Then: **Dashboard → "Load the demo project"** (or create your own) →
open the project → **"Use the demo message"** → **Analyze against the
contract** → review the change order → **Save & share** → open the
client confirmation page and approve it.

Verify the core logic without a browser:

```bash
npm run test:rules   # rule classifier + pricing checks (see docs/verification.md)
npm run typecheck    # tsc --noEmit
```

## Deploy

Not deployed yet. Deploy-ready: `amplify.yml` at the repo root holds the
Amplify Hosting build settings (`npm ci` → `npm run build`, Next.js SSR).
Once the public GitHub repo exists, connect it in the Amplify console
(Hosting → "Connect a repository") and Amplify builds and serves it on
the free tier; no build-time secrets are needed while the backend is
still local-only. Deployment steps and the owner's checklist live in
`STATUS.md`.

## Running costs

_Not yet measurable — nothing is deployed._ Real numbers (Amplify
free-tier usage, Bedrock cost per analysis at the actual model/region,
database/storage) will be read from the AWS console/bill after deployment
and written here. Bedrock is not free by default; model, region and free
tier must be confirmed before going live.

## Screenshots

_To be added after deployment (real UI, not mockups)._

## Docs

- `STATUS.md` — what is real, what is placeholder, what the owner must do
- `docs/demo-script.md` — the 3-minute video storyboard
- `docs/architecture.md` — architecture + data flow
- `docs/verification.md` — test results for the classifier and pricing

## License

MIT — see `LICENSE`.
