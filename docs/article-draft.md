# ScopeSignal — article draft (DRAFT, 2026-12-12)

> Status: **draft for Leona's review, not final.** Word count of the body
> below (excluding this header and the bracketed notes): **1,021 words,
> verified 2026-12-12** — above the 500-word minimum.
>
> What is filled from the real build: Overview, Problem, Aha moment,
> Tip — all drawn from the actual Dec 10 scaffold work and its verified
> test results (`docs/verification.md`, 12/12 checks). What is still
> a placeholder: **§6 Running costs** (needs real numbers from the AWS
> console after deployment — Bedrock is not free by default) and the
> **"What I learned"** paragraph's second half (real-freelancer testing
> is scheduled Dec 29–Jan 5 in the brief; do not claim it happened).
> The app in this draft is described honestly as rule-based in the MVP;
> the Bedrock version is described as the planned production classifier,
> not as something already working.

---

**Title: ScopeSignal: Stop Doing Free Work**

## 1. Overview

ScopeSignal is a scope-protection assistant for freelancers. When a client
asks for something new, the app compares the request against the original
contract, flags the work that falls outside the agreed scope, and turns it
into a change order — extra hours, a suggested price, a revised delivery
date — that the client can approve online, in one click.

The whole flow is three steps. First, the freelancer records the original
scope: the contract text, or a plain list of what was agreed. Second, when
a new request arrives, they paste the client's message into the app. Third,
the app classifies every item — in scope, out of scope, new feature, or
check the contract — and generates a change order with a shareable
confirmation page. Every change is logged, so there is a clear record of
what was agreed, what changed, and what it cost.

ScopeSignal is built with Next.js and TypeScript, deployed on AWS Amplify
Hosting, in the #workplace-efficiency category. The MVP classifies with
local rules that run in the browser; the production classifier is planned
on Amazon Bedrock, with the same four-way output — in scope, out of scope,
new feature, check the contract — so the Bedrock version is a swap of one
module (`src/lib/bedrock.ts`), not a rewrite of the app.

## 2. The problem it solves

Scope creep is the quiet tax on freelance work. A client hires you for a
five-page website. Then they want three more pages. Then a membership
system. Then a fourth redesign of the work you already delivered. Each
request sounds small. Added up, they can double the job — and freelancers
often absorb the cost rather than start an awkward conversation about money.

The numbers back this up. In a survey of 2,250 freelancers by iHire,
36.1% named unclear scope as the biggest challenge in working with
clients. Upwork lists scope creep as a problem that hurts freelancers'
efficiency and earnings. I know it firsthand: I take freelance work on
Upwork and Fiverr, and I have watched small "one more thing" requests
grow into unpaid weeks.

ScopeSignal exists to make that conversation easy instead of awkward. It
does not argue with the client. It shows the comparison — what was agreed,
what is new, what it costs — and lets the client approve it. Extra work
gets paid for. That is the whole idea.

## 3. The aha moment

The aha moment came from a single test case, not from a grand design
insight. The demo scenario ends with the client asking for a fourth
redesign of the homepage, when the contract includes only one revision.
My first instinct was to price it: a redesign takes hours, so charge
hours. But that is exactly the wrong move. A fourth redesign is not a
pricing question, it is a contract question — what the contract says
about extra rounds decides whether it is billable at all, and an app
that guesses wrong either undercharges the freelancer or overcharges
the client.

So the classifier got a fourth category: "check the contract." Items in
that category are listed, explained, and deliberately *not* priced —
zero hours, flagged for human review. The same rule protects the app
from itself everywhere else: any request no rule recognises falls back
to "check the contract" instead of being silently filed as in scope.
The twelve automated checks for the classifier include exactly this:
an unknown request must never be priced, and a second redesign against
one included revision must be flagged, not billed. The moment I saw
that test list pass, the product finally made sense to me: ScopeSignal
is not a pricing machine. It is a machine that knows when *not* to
price — and that restraint is what makes a client trust the change
order it does produce.

## 4. A tip that helped

Write the verification before you believe the demo. Before I recorded
anything or wrote a word of the article, I wrote twelve small checks
for the classifier and the pricing — one per behaviour the demo depends
on — and ran them with `npm run test:rules`. The demo numbers in the
video (28 extra hours, $980, new delivery December 25) are not numbers
I typed into a slide; they are the output of that test run, and the
same run proves the change order, the delivery-date shift, and the
zero-dollar case when nothing is billable. Two real bugs in the page
code surfaced the same way, through `tsc --noEmit`, before the build
ever ran. The tip is boring and it works: if a number is going to
appear on screen, make a test produce it first.

The second thing that helped was writing the demo script before writing
the code. The script fixed the scenario — five pages, then three more
pages, a membership system, a fourth redesign — and every feature had
to earn its place by serving that one three-minute story. Anything that
did not serve it (payments, full project management, a chatbot) stayed
out of the MVP by design.

## 5. What I learned, and what I would do differently

I learned that the hardest part of this product is not classification,
it is the boundary between deciding and deferring. A classifier that
answers everything looks impressive and is wrong in exactly the cases
that cost a freelancer money. Building the "check the contract"
category — and testing that it triggers — took more care than the
pricing math, and it is the part I am proudest of.

What I would do differently next time: start the cloud backend earlier.
The MVP runs entirely in the browser — data in localStorage, no login,
no shared database — which means the client confirmation link only
works in the browser where the change order was created. That is fine
for a demo and wrong for a real product, where the client opens the
link on their own phone. The Amplify backend (Auth + Data) is the
next build step, and the app is structured for it: the store and the
classifier are separate modules, so the cloud swap touches two files,
not the whole app.

[Real-freelancer testing — TO FILL after the brief's Dec 29–Jan 5
testing window: who tried it, what broke, what changed. Do not claim
testing happened before it does.]

## 6. What it costs to run

[TO FILL AFTER DEPLOYMENT — read the real numbers from the AWS
console/bill: Amplify Hosting free-tier usage, Bedrock cost per
analysis at the actual model and region, database/storage cost. Do not
estimate from memory. Bedrock is not free by default; confirm the
model, region and free tier that apply before going live.]
