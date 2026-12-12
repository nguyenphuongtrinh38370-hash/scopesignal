# ScopeSignal — demo shooting script (final, ≤ 2:50, record 2026-12-12+)

> Record real clicks on the deployed app (or, until deployment, the
> local production build `npm run start`). No slides as substitutes.
> Total must stay under 3:00 — this script runs 2:50 with 10s spare.
> Narration in English, slow pace. Add subtitles in post if wanted.
>
> **Honesty rule for the voiceover:** until Bedrock is wired up and
> tested against a real response, do NOT say "AI" or "Bedrock" on
> camera. Say "ScopeSignal compares…" — the build in the video
> classifies with local rules (see `docs/verification.md`).

## Setup before recording

1. Open the app in a clean browser window (fresh localStorage so the
   dashboard is empty — or use a fresh profile).
2. Have the client message ready to paste (exact text in §"Demo data").
3. Screen-recorder on, 1080p, browser zoom 100%, hide bookmarks bar.

## Shot list

| Time | On screen (exact clicks) | Narration (say this) |
|---|---|---|
| 0:00–0:20 | Dashboard. Click **"Load the demo project (5-page website)"**. | "A client hires you for a five-page website. Then the requests start coming in." |
| 0:20–0:45 | Project card appears: "5-page website for Bright Bakery — Rate $35/h — Delivery 2026-12-20". Click **"Open project →"**. | "First, record what was agreed. Five pages, one design revision, delivery December 20th." |
| 0:45–1:20 | Project page. Click **"Use the demo message"** (pastes the 4-item client message), then **"Analyze against the contract"**. Classification table appears; out-of-scope rows show in red. Pause 3s on the table. | "Paste the client's message. ScopeSignal compares it to the contract — in scope, out of scope, new feature, or check the contract." |
| 1:20–2:00 | Scroll to the change-order card: 28 extra hours, $980, new delivery 2026-12-25. The 4th redesign is listed as "check contract — not priced". | "Three new pages and a membership system are out of scope. Here is the change order — 28 hours, $980, new delivery December 25th. The fourth redesign is flagged, not priced — the contract decides." |
| 2:00–2:25 | Click **"Save & share with client →"**, then click **"Open the client confirmation page"**. Client view: the change order summary. Click **Approve**. Return to the change log — status shows "approved". | "Share the link. The client approves online, and every change is logged." |
| 2:25–2:50 | Back to the dashboard. The stat row now shows 1 project, 1 change order, $980 recovered via approved orders. | "Extra work, paid for. ScopeSignal — scope protection for freelancers. #workplace-efficiency" |

## Demo data (exact text — do not improvise)

Original scope (already in the demo project): 5-page website — Home,
About, Services, Portfolio, Contact; 1 design revision included;
mobile-responsive; contact form; delivery 2026-12-20; rate $35/h.

Client message:

> Please change the text on the About page.
> Add 3 more pages: Blog, FAQ, and Testimonials.
> Add a membership system so customers can sign up and log in.
> This is the 4th time we are asking to redesign the homepage.

## Expected on-screen result (verified, `docs/verification.md`)

| Request | Classification | Hours |
|---|---|---|
| Change the text on the About page | In scope | 0 |
| Add 3 more pages | Out of scope | 12h |
| Add a membership system | New feature | 16h |
| 4th redesign of the homepage | Check contract | not priced |

Change order: **28h × $35 = $980**, new delivery **2026-12-25**.

## If a take goes wrong

- If a classification differs from the table above, STOP — do not
  record around it. The classifier is deterministic; a difference
  means the pasted text differs from the demo message. Re-paste the
  exact text.
- If the confirmation link shows nothing, you are in a different
  browser/profile than the one that created the order (localStorage
  demo store). Re-record the whole flow in one browser session.
- After recording, check the file length before editing: **< 3:00**.
