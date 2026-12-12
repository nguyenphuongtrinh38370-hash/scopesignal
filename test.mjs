/**
 * Rule-classifier + pricing verification.
 *
 * Run:  npm run test:rules
 *   (copies src/lib + src/types to a temp dir, rewrites the "@/types"
 *   alias to relative paths, and runs the assertions below against the
 *   TypeScript sources via Node 24's built-in type stripping — no cloud,
 *   no network calls, no cost, no npm install needed.)
 *
 * Scenario under test: the demo from docs/demo-script.md —
 * 5-page website, then the client asks for a text change, 3 extra pages,
 * a membership system, and a 4th redesign.
 */

import { strict as assert } from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "scopesignal-test-"));
fs.mkdirSync(path.join(tmp, "lib"));
fs.mkdirSync(path.join(tmp, "types"));
for (const f of ["pricing.ts", "classify.ts", "demo-data.ts"]) {
  const src = fs.readFileSync(path.join(root, "src", "lib", f), "utf8")
    .replaceAll('from "@/types"', 'from "../types/index.ts"')
    .replaceAll('from "./pricing"', 'from "./pricing.ts"');
  fs.writeFileSync(path.join(tmp, "lib", f), src);
}
fs.copyFileSync(
  path.join(root, "src", "types", "index.ts"),
  path.join(tmp, "types", "index.ts"),
);

const { classifyItems, billableHours, splitClientMessage } = await import(
  path.join(tmp, "lib", "classify.ts")
);
const { calculateQuote, shiftDeliveryDate } = await import(
  path.join(tmp, "lib", "pricing.ts")
);
const { DEMO_PROJECT, DEMO_CLIENT_MESSAGE } = await import(
  path.join(tmp, "lib", "demo-data.ts")
);

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`  ok - ${name}`);
}

console.log("ScopeSignal rule-classifier verification");
console.log(`Demo project: ${DEMO_PROJECT.name} (rate $${DEMO_PROJECT.hourlyRate}/h, delivery ${DEMO_PROJECT.deliveryDate})`);
console.log("");

check("message splits into 4 items", () => {
  assert.equal(splitClientMessage(DEMO_CLIENT_MESSAGE).length, 4);
});

const items = classifyItems(DEMO_CLIENT_MESSAGE, DEMO_PROJECT);
check("text change on About page -> in scope, 0h", () => {
  assert.equal(items[0].classification, "in-scope");
  assert.equal(items[0].estimatedHours, 0);
});
check("3 extra pages -> out of scope, 12h (3 x 4h)", () => {
  assert.equal(items[1].classification, "out-of-scope");
  assert.equal(items[1].estimatedHours, 12);
});
check("membership system -> new feature, 16h", () => {
  assert.equal(items[2].classification, "new-feature");
  assert.equal(items[2].estimatedHours, 16);
});
check("4th redesign, only 1 revision included -> check contract, not priced", () => {
  assert.equal(items[3].classification, "check-contract");
  assert.equal(items[3].estimatedHours, 0);
  assert.equal(items[3].needsReview, true);
});

check("billable hours = 28 (12 + 16, review item excluded)", () => {
  assert.equal(billableHours(items), 28);
});

const quote = calculateQuote(billableHours(items), DEMO_PROJECT.hourlyRate);
check("quote = 28h x $35 = $980", () => {
  assert.equal(quote.suggestedPrice, 980);
});

check("new delivery = 2026-12-25 (28h / 6h per working day = 5 working days from Sun 2026-12-20)", () => {
  assert.equal(shiftDeliveryDate(DEMO_PROJECT.deliveryDate, 28), "2026-12-25");
});

// Edge cases: the classifier must never silently call extra work "in scope".
check("unknown request falls back to check-contract, never in-scope", () => {
  const [x] = classifyItems("Could you also look into the thing we discussed?", DEMO_PROJECT);
  assert.equal(x.classification, "check-contract");
  assert.equal(x.needsReview, true);
});
check("2nd revision when 1 included -> check contract; 1st revision -> in scope", () => {
  const [a] = classifyItems("This is the 2nd redesign of the homepage.", DEMO_PROJECT);
  assert.equal(a.classification, "check-contract");
  const [b] = classifyItems("First revision: please move the logo left.", DEMO_PROJECT);
  assert.equal(b.classification, "in-scope");
});
check("typo fix on existing page -> in scope", () => {
  const [x] = classifyItems("Please fix the typo on the Contact page.", DEMO_PROJECT);
  assert.equal(x.classification, "in-scope");
});
check("quote is 0 when nothing is billable", () => {
  assert.equal(calculateQuote(0, 35).suggestedPrice, 0);
});

console.log("");
console.log(`All ${passed} checks passed.`);
console.log("Summary: 28 extra hours, $980 suggested price, new delivery 2026-12-25.");
