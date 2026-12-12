/**
 * RULE-BASED CLASSIFIER — LOCAL PLACEHOLDER, NOT AI.
 *
 * This classifier runs entirely in the browser / Node with keyword rules.
 * It exists so the MVP flow (paste request -> classify -> change order)
 * works end-to-end before Bedrock is wired up.
 *
 * The production version must replace `classifyItems` with a Bedrock call
 * (see src/lib/bedrock.ts). Do NOT claim the app uses Bedrock / AI until
 * that swap is done and verified against a real Bedrock response.
 *
 * Rule order matters — first match wins:
 *   1. Revision-count check  (e.g. "4th redesign" vs 1 included revision)
 *   2. New-feature keywords (membership, login, payment, ...)
 *   3. In-scope keywords    (text edits, typo fixes on existing pages)
 *   4. Out-of-scope keywords (extra pages, new sections, ...)
 *   5. Fallback: check-contract — never silently guess "in scope".
 */

import type { ClassifiedItem, Classification, Project } from "@/types";
import {
  HOURS_MEMBERSHIP_SYSTEM,
  HOURS_PER_EXTRA_PAGE,
} from "./pricing";

const NEW_FEATURE_KEYWORDS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\bmembership\b/i, label: "membership system" },
  { pattern: /\b(sign[\s-]?up|sign[\s-]?in|log[\s-]?in|user account|user registration)\b/i, label: "user accounts / login" },
  { pattern: /\b(payment|checkout|stripe|paypal|subscription billing)\b/i, label: "payments" },
  { pattern: /\b(e-?commerce|online store|shopping cart)\b/i, label: "e-commerce" },
  { pattern: /\b(admin (panel|dashboard)|cms|content management)\b/i, label: "admin / CMS" },
  { pattern: /\b(api integration|third-?party integration|zapier)\b/i, label: "third-party integration" },
  { pattern: /\b(booking system|calendar booking|appointment)\b/i, label: "booking system" },
  { pattern: /\b(multi-?language|translation|i18n)\b/i, label: "multi-language support" },
  { pattern: /\b(blog system|newsletter system)\b/i, label: "blog / newsletter system" },
];

const IN_SCOPE_KEYWORDS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(typo|spelling|grammar)\b/i, label: "typo / wording fix" },
  { pattern: /\b(change|update|edit|fix|correct|rewrite)\b.{0,40}\b(text|copy|wording|headline|paragraph)\b/i, label: "text edit on existing content" },
  { pattern: /\b(text|copy|wording)\b.{0,30}\b(change|update|edit|fix|correct)\b/i, label: "text edit on existing content" },
  { pattern: /\b(swap|replace)\b.{0,30}\b(image|photo|picture)\b/i, label: "image swap on existing page" },
  { pattern: /\b(update|change)\b.{0,30}\b(phone|email|address|link)\b/i, label: "contact-detail update" },
];

const OUT_OF_SCOPE_KEYWORDS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(add|extra|additional|new|more)\b.{0,25}\bpages?\b/i, label: "additional pages" },
  { pattern: /\b(add|create|build)\b.{0,25}\b(section|landing page)\b/i, label: "new section / landing page" },
  { pattern: /\bseo\b/i, label: "SEO work" },
  { pattern: /\b(logo design|brand(ing)? redesign)\b/i, label: "logo / branding" },
  { pattern: /\b(video|animation|motion graphics)\b/i, label: "video / animation" },
  { pattern: /\b(add|new)\b.{0,25}\b(form|survey|quiz)\b/i, label: "new form / survey" },
];

/** "3 more pages", "add 3 pages", "three new pages" -> 3. Defaults to 1. */
export function extractPageCount(text: string): number {
  const digit = text.match(/(\d+)\s*(more\s+)?pages?\b/i);
  if (digit) return parseInt(digit[1], 10);
  const words: Record<string, number> = {
    one: 1, two: 2, three: 3, four: 4, five: 5,
    six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  };
  const word = text.match(
    /\b(one|two|three|four|five|six|seven|eight|nine|ten)\b\s*(more\s+)?pages?\b/i,
  );
  if (word) return words[word[1].toLowerCase()];
  return /\bpages?\b/i.test(text) ? 1 : 0;
}

/**
 * "4th redesign", "redesign for the 4th time", "fourth revision"
 * -> revision number 4. Returns null when no ordinal is found.
 */
export function extractRevisionNumber(text: string): number | null {
  const digit = text.match(/(\d+)(st|nd|rd|th)\b/i);
  if (digit) return parseInt(digit[1], 10);
  const words: Record<string, number> = {
    first: 1, second: 2, third: 3, fourth: 4, fifth: 5,
    sixth: 6, seventh: 7, eighth: 8,
  };
  const word = text.match(
    /\b(first|second|third|fourth|fifth|sixth|seventh|eighth)\b/i,
  );
  if (word && /\b(revision|redesign|rework|round)\b/i.test(text)) {
    return words[word[1].toLowerCase()];
  }
  return null;
}

function classifyOne(
  text: string,
  project: Project,
): { classification: Classification; reason: string; estimatedHours: number; needsReview: boolean } {
  const trimmed = text.trim();

  // 1. Revision-count check: a redesign round beyond the included revisions
  //    is not priced automatically — the contract decides.
  if (/\b(revision|redesign|rework|another round)\b/i.test(trimmed)) {
    const n = extractRevisionNumber(trimmed);
    if (n !== null && n > project.revisionsIncluded) {
      return {
        classification: "check-contract",
        reason: `Revision #${n} requested, but the contract includes only ${project.revisionsIncluded} revision(s). Check what the contract says about extra rounds.`,
        estimatedHours: 0,
        needsReview: true,
      };
    }
    if (n !== null) {
      return {
        classification: "in-scope",
        reason: `Revision #${n} is within the ${project.revisionsIncluded} included revision(s).`,
        estimatedHours: 0,
        needsReview: false,
      };
    }
    return {
      classification: "check-contract",
      reason: "A redesign/revision was requested without a clear round number — check the contract's revision clause.",
      estimatedHours: 0,
      needsReview: true,
    };
  }

  // 2. New feature.
  for (const { pattern, label } of NEW_FEATURE_KEYWORDS) {
    if (pattern.test(trimmed)) {
      const hours = /\bmembership\b/i.test(trimmed)
        ? HOURS_MEMBERSHIP_SYSTEM
        : 12;
      return {
        classification: "new-feature",
        reason: `New capability not in the original scope: ${label}.`,
        estimatedHours: hours,
        needsReview: false,
      };
    }
  }

  // 3. In scope.
  for (const { pattern, label } of IN_SCOPE_KEYWORDS) {
    if (pattern.test(trimmed)) {
      return {
        classification: "in-scope",
        reason: `Small edit to already-delivered work: ${label}.`,
        estimatedHours: 0,
        needsReview: false,
      };
    }
  }

  // 4. Out of scope.
  for (const { pattern, label } of OUT_OF_SCOPE_KEYWORDS) {
    if (pattern.test(trimmed)) {
      const pages = extractPageCount(trimmed);
      const hours = pages > 0 ? pages * HOURS_PER_EXTRA_PAGE : 8;
      return {
        classification: "out-of-scope",
        reason: `Not in the original scope: ${label}${pages > 0 ? ` (${pages} page${pages > 1 ? "s" : ""} x ${HOURS_PER_EXTRA_PAGE}h)` : ""}.`,
        estimatedHours: hours,
        needsReview: false,
      };
    }
  }

  // 5. Fallback: never guess. A human checks the contract.
  return {
    classification: "check-contract",
    reason: "No rule matched this request — review it against the contract before pricing.",
    estimatedHours: 0,
    needsReview: true,
  };
}

/** Split a pasted client message into one item per line / bullet / sentence. */
export function splitClientMessage(message: string): string[] {
  return message
    .split(/\r?\n|(?<=[.!?])\s+(?=[A-Z0-9"])/)
    .map((s) => s.replace(/^[-•*\d.)\s]+/, "").trim())
    .filter((s) => s.length > 3);
}

export function classifyItems(message: string, project: Project): ClassifiedItem[] {
  return splitClientMessage(message).map((text, i) => {
    const r = classifyOne(text, project);
    return { id: `item-${i + 1}`, text, ...r };
  });
}

/** Billable hours = priced out-of-scope + new-feature items only. */
export function billableHours(items: ClassifiedItem[]): number {
  return items
    .filter((i) => i.classification === "out-of-scope" || i.classification === "new-feature")
    .reduce((sum, i) => sum + i.estimatedHours, 0);
}
