# ScopeSignal — verification log

Run: `npm run test:rules` (Node 24, no network, no cost).
Also verified: `npx tsc --noEmit` (exit 0) and `npm run build`
(exit 0, 6 routes) on 2026-12-10.

## Demo scenario (from docs/demo-script.md)

Original scope: 5-page website (Home, About, Services, Portfolio,
Contact), 1 design revision included, delivery **2026-12-20**, rate
**$35/h** (the freelancer's Upwork rate).

Client message (4 items):

1. "Please change the text on the About page."
2. "Add 3 more pages: Blog, FAQ, and Testimonials."
3. "Add a membership system so customers can sign up and log in."
4. "This is the 4th time we are asking to redesign the homepage."

## Results — 12/12 checks passed (2026-12-10)

| # | Check | Result |
|---|---|---|
| 1 | Message splits into 4 items | ✅ |
| 2 | Text change → in scope, 0h | ✅ |
| 3 | 3 extra pages → out of scope, 12h (3 × 4h) | ✅ |
| 4 | Membership system → new feature, 16h | ✅ |
| 5 | 4th redesign, 1 revision included → check contract, 0h, needs review | ✅ |
| 6 | Billable hours = 28 (12 + 16; review item excluded) | ✅ |
| 7 | Quote = 28h × $35 = **$980** | ✅ |
| 8 | New delivery = **2026-12-25** (28h ÷ 6h/day = 5 working days from Sun 2026-12-20) | ✅ |
| 9 | Unknown request → check-contract fallback, never silently in-scope | ✅ |
| 10 | 2nd redesign → check contract; 1st revision → in scope | ✅ |
| 11 | Typo fix on existing page → in scope | ✅ |
| 12 | Quote is $0 when nothing is billable | ✅ |

## What this proves — and what it does not

- ✅ The end-to-end MVP flow is internally consistent: split → classify
  → hours → price → new delivery date, with sane numbers for the demo.
- ✅ The classifier never prices work it cannot recognise: unmatched or
  over-limit revision requests fall back to "check contract" with 0
  priced hours.
- ❌ This does **not** prove AI classification works — the classifier is
  keyword rules running locally. Real Bedrock behaviour must be verified
  separately after `src/lib/bedrock.ts` is implemented.
- ❌ This does **not** prove the deployed app works — nothing is deployed
  yet. The build check only proves the Next.js pages compile.

## Typecheck / build (2026-12-10)

- `npx tsc --noEmit` → exit 0 (after fixing 2 real errors: state
  narrowing lost inside event-handler closures).
- `npm run build` → exit 0; routes: `/`, `/projects`, `/projects/[id]`,
  `/change-orders`, `/confirm/[token]` (+ `/_not-found`).
- `npm install` was run once locally to get Next.js/React/TypeScript
  for the typecheck and build (29 packages). `node_modules/` and
  `.next/` are git-ignored and are **not** part of the deliverable.

## Re-verification (2026-12-12, no code changed since Dec 10)

- `npm run test:rules` → **12/12 checks passed** again (same demo
  numbers: 28h, $980, new delivery 2026-12-25).
- `npx tsc --noEmit` → exit 0.
- `npm run build` → exit 0, 6 routes (same as Dec 10).
- Production server (`npm run start`, port 3100): `/`, `/projects`,
  `/change-orders` all **HTTP 200**; home page renders "Extra work,
  paid for.", the "Load the demo project" button, and the honest
  "Demo build — rule-based" notice.
- New files since Dec 10: `amplify.yml` (Amplify Hosting build spec),
  `docs/article-draft.md` (1,021 words, verified), 
  `docs/demo-shooting-script.md` (exact-click shooting script).
  None of these change app behaviour; tests/build re-run above cover
  the repo as it stands now.
