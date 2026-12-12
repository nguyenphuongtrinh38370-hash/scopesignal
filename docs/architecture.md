# ScopeSignal — architecture

## What it is

A scope-protection assistant for freelancers. When a client asks for
something new, the app compares the request against the original contract,
flags the work that falls outside the agreed scope, and generates a change
order (extra hours, suggested price, revised delivery date) that the
client can approve online.

Category: **#workplace-efficiency** — AWS Amplify "Amplify Your Ideas".

## System overview (target state)

```
Freelancer (browser)                Client (browser, no login)
  │                                     │
  │ 1. Record scope                    │
  │ 2. Paste client request            │
  │ 3. Classify + change order         │
  │ 4. Share confirm link ─────────────┼─► 5. Approve / decline
  │                                     │
  ▼                                     ▼
Next.js App Router (Amplify Hosting)
  ├─ src/app/            pages (dashboard, projects, confirm)
  ├─ src/lib/classify.ts → Bedrock (production) / rules (MVP placeholder)
  ├─ src/lib/pricing.ts  hours × rate, delivery-date shift
  └─ src/lib/store.ts    → Amplify Data (production) / localStorage (MVP)
Amplify Gen 3 backend (auth + data) — NOT BUILT YET
  ├─ amplify/auth/resource.ts   email login, owner-only data
  └─ amplify/data/resource.ts   Project + ChangeOrder models
```

## Data flow

1. **Project created** — freelancer enters the original scope (free text,
   one item per line), revisions included, delivery date, hourly rate.
2. **Request pasted** — client message is split into items (one per line /
   sentence).
3. **Classification** — each item is classified as in-scope, out-of-scope,
   new-feature, or check-contract, with a reason and an hour estimate.
   - MVP: local keyword rules (`src/lib/classify.ts`). Verified against
     the demo scenario in `docs/verification.md`.
   - Production: Amazon Bedrock (`src/lib/bedrock.ts`, placeholder).
4. **Change order** — billable items (out-of-scope + new-feature) are
   summed; price = hours × hourly rate (default $35, the freelancer's
   Upwork rate); delivery date shifts by working days at 6h/day.
   Items flagged "check contract" are listed but NOT priced.
5. **Confirmation** — a tokenised public link (`/confirm/[token]`) lets
   the client approve or decline; the decision is written back to the
   change log.

## Data model

See `src/types/index.ts`: `Project`, `ClassifiedItem`, `ChangeOrder`.
The Amplify Data schema in `amplify/data/resource.ts` mirrors these
types (placeholder — uncomment after backend init).

## What is NOT built

- No authentication (Amplify Auth placeholder).
- No cloud database (localStorage demo store only).
- No Bedrock call (rule-based classifier placeholder).
- No payments, no full project management, no chatbot — out of MVP scope
  by design (see the brief).

## Running costs

Not yet measurable — nothing is deployed. Fill in real numbers from the
AWS console/bill after deployment: Amplify free-tier usage, Bedrock cost
per analysis (model + region TBD), database/storage cost. Do not estimate
from memory.
