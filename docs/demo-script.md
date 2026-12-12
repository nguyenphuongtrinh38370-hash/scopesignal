# ScopeSignal — demo script (3 minutes, ≤ 2:50)

Scenario (from the brief): a client hires a freelancer for a **5-page
website**. Then the requests start coming in. Record the whole flow with
real clicks — no slides as substitutes.

| Time | Screen | Narration / subtitle (English) |
|---|---|---|
| 0:00–0:20 | Phone/chat screenshot of the client message; cut to the ScopeSignal home page | "A client hires you for a five-page website. Then the requests start coming in." |
| 0:20–0:45 | New project form: paste the contract / 5-page list, 1 revision, delivery 2026-12-20; save | "First, record what was agreed. Five pages, one design revision." |
| 0:45–1:20 | Project page: paste the client message, click Analyze; classification table appears, out-of-scope rows in red | "Paste the client's message. ScopeSignal compares it to the contract — in scope, out of scope, new feature." |
| 1:20–2:00 | Change order card: out-of-scope list + extra hours + suggested price + new delivery date | "Three new pages and a membership system are out of scope. Here is the change order — hours, price, new delivery date." |
| 2:00–2:25 | Confirmation page: open the share link, client clicks Approve; change log shows the decision | "Share the link. The client approves online, and every change is logged." |
| 2:25–2:50 | Back to the dashboard; one-line summary + category tag | "Extra work, paid for. ScopeSignal — scope protection for freelancers. #workplace-efficiency" |

## The exact demo data

Original scope (project form):

- 5-page website: Home, About, Services, Portfolio, Contact
- 1 design revision included
- Mobile-responsive layout
- Contact form on the Contact page
- Delivery: 2026-12-20

Client message (paste on the project page):

> Please change the text on the About page.
> Add 3 more pages: Blog, FAQ, and Testimonials.
> Add a membership system so customers can sign up and log in.
> This is the 4th time we are asking to redesign the homepage.

## Expected result on screen (verified — see docs/verification.md)

| Request | Classification | Hours |
|---|---|---|
| Change the text on the About page | In scope | 0 |
| Add 3 more pages | Out of scope | 12h (3 × 4h) |
| Add a membership system | New feature | 16h |
| 4th redesign of the homepage | Check contract | not priced yet |

Change order: **28 extra hours × $35/h = $980**, new delivery
2026-12-25 (original 2026-12-20 + 5 working days at 6h/day).

## Recording notes

- Screen recording + real clicks; narration in English, speak slowly.
- Total must stay under 3:00; subtitles can be added in post.
- **Honesty note for the voiceover:** the build in this video classifies
  with local rules. Do not say "AI" / "Bedrock" on camera until the
  Bedrock version is actually wired up and tested.
