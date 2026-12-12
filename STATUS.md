# ScopeSignal — STATUS (2026-12-10)

Local MVP scaffold, ready for Leona to review. Nothing has been deployed,
no repo created, no AWS login, no money spent, nothing submitted.

## What is real (verified)

- ✅ **Rule-based classifier** (`src/lib/classify.ts`) — splits a pasted
  client message, classifies each item (in scope / out of scope /
  new feature / check contract), estimates hours. **12/12 checks pass**
  (`npm run test:rules`, results in `docs/verification.md`).
- ✅ **Pricing** (`src/lib/pricing.ts`) — quote = billable hours × rate
  (default $35/h, her Upwork rate, configurable per project); delivery
  date shifts by working days at 6h/day. Demo result: **28h → $980,
  delivery 2026-12-20 → 2026-12-25**.
- ✅ **Pages compile and build** — `npx tsc --noEmit` exit 0,
  `npm run build` exit 0 (6 routes). Dashboard, new-project form,
  project analysis page, change-order list, client confirmation page
  (approve/decline writes back to the change log).
- ✅ **Docs** — README (with the required 7 items, cost + screenshots
  marked as pending), demo script, architecture, verification log.

## What is placeholder (do NOT claim otherwise)

- ⚠️ **Classifier is local rules, NOT AI.** `src/lib/bedrock.ts` throws
  "not connected". Never say the app "uses Bedrock/AI" until the
  Bedrock version is wired up and tested against a real response.
- ⚠️ **No Amplify backend.** `amplify/auth` + `amplify/data` are
  commented-out skeletons; `src/lib/amplify.ts` is a no-op.
- ⚠️ **No cloud data / auth.** `src/lib/store.ts` is browser
  localStorage only — the client confirmation link works only in the
  browser where the change order was created.
- ⚠️ **Not deployed.** No public link, no screenshots, no real running
  cost. README says so explicitly.

## Prep-pack §7 — "needs her nod" checklist, status

| Item (prep §7) | Status |
|---|---|
| 建 GitHub 仓库 `scopesignal`（公开，MIT） | ⏳ **Waiting on her** — scaffold is ready to push as-is once she nods. Do NOT create the repo without her nod. |
| 录演示视频（按 docs/demo-script.md 分镜） | ⏳ Waiting on her — script ready; needs her call on voiceover vs. screen-only + subtitles. |
| 文章定稿（3 个占位符：aha 时刻 / 帮上忙的技巧 / 学到什么 / 运行成本） | ⏳ Blocked on real build + deploy — placeholders must stay empty until then. Draft is in the prep pack §3. |
| 开始开发的时间点（简报：12 月 11–20 日开发 MVP） | ✅ Scaffold done 12 月 10 日，ahead of schedule; MVP code exists now, Bedrock/cloud phase still per the brief's 12 月 21–28 日 window. |
| Bedrock 费用确认（模型、区域、免费额度） | ⏳ **Must confirm before deploy** — Bedrock is not free by default. |

## What Leona needs to do (in order)

1. **Review this scaffold and nod (or ask for changes).** Then nod to
   create the public GitHub repo `scopesignal` under
   `nguyenphuongtrinh38370` (MIT licence).
2. **On her Windows PC:** install AWS CLI v2 + Node.js 22.12+; run
   `aws --version`, `aws login`, `aws agent-toolkit add-skill
   --skill-name aws-amplify`, verify with
   `aws sts get-caller-identity`; restart Codex/agent so the skill loads.
3. **Confirm Bedrock cost** (model, region, free tier) before any
   Bedrock call is written — avoid a surprise bill.
4. **Create the Amplify backend** (`aws amplifygen3 create --name
   scopesignal`, `local init`, `deploy --env production`) — then the
   placeholders in `amplify/` and `src/lib/bedrock.ts` get implemented
   and the localStorage store is swapped for Amplify Data.
5. **Check the Builder Center Rules page herself** — confirm mainland
   China is not on the exclusion list (the prep pack could not verify
   this from the public page text; it is the biggest eligibility risk).
6. **Record the demo video** per `docs/demo-script.md`, then fill the
   article placeholders from the real build and review the final draft.

## Blockers / notes

- GitHub repo not created (needs her nod — red line).
- AWS CLI / Node install, Bedrock access, Amplify deploy all need her
  Windows PC (cloud browser cannot do them).
- `npm install` was run locally once for typecheck/build; `node_modules/`
  and `.next/` are git-ignored, not part of the deliverable.
- Typecheck note: the first `npx tsc` run failed only because
  dependencies were not installed; after install it found 2 real
  errors in page code, both fixed (see `docs/verification.md`).

## 2026-12-12 — deploy-ready pass (no AWS, no money spent)

Re-verified, all green: `npm run test:rules` 12/12, `tsc --noEmit`
exit 0, `npm run build` exit 0 (6 routes), production server
`/` `/projects` `/change-orders` all HTTP 200 with the demo button
and the honest "Demo build — rule-based" notice rendering.

Added today:
- `amplify.yml` — Amplify Hosting build spec (`npm ci` → `npm run build`,
  Next.js SSR). Once the GitHub repo exists, connect it in the Amplify
  console and it builds on the free tier. No build-time secrets needed
  while the backend is local-only.
- `docs/article-draft.md` — 500+ word article draft, **1,021 words
  verified**. Overview/Problem/Aha/Tip filled from the real Dec 10
  build (the aha moment is the genuine "check the contract" design
  decision); §6 Running costs and the second half of §5 stay
  placeholders until deployment / real-freelancer testing happen.
- `docs/demo-shooting-script.md` — exact-click shooting script
  (≤ 2:50) with real button labels verified against the page code;
  includes the honesty rule (no "AI"/"Bedrock" on camera until
  Bedrock is actually wired up).
- Local git repo initialised in this directory (first commit, no
  remote yet) — pushing is one command once she creates the public
  `scopesignal` repo under `nguyenphuongtrinh38370`.
- `docs/verification.md` updated with the Dec 12 re-run.

Still NOT done (needs her / AWS): Bedrock classifier, Amplify Auth +
Data backend, cloud data (localStorage only — confirm link works in
one browser only), public deploy link, GitHub repo, demo video
recording, article final fill (costs + testing), eligibility check
(Rules page — mainland China exclusion list, still unverified).
Nothing deployed, nothing submitted, no money spent.
