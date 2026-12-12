/**
 * BEDROCK INTEGRATION — PLACEHOLDER. NOT WIRED UP.
 *
 * The production classifier must call Amazon Bedrock here (model, region
 * and cost to be confirmed before deployment — Bedrock is NOT free by
 * default). Until this file is implemented against a real Bedrock
 * response, the app uses the local rule-based classifier in
 * src/lib/classify.ts and must be described as rule-based, never as AI.
 *
 * Planned shape (to be filled after AWS access is set up):
 *   - Model: TBD (e.g. anthropic.claude-3-5-sonnet / haiku) + region TBD
 *   - Input: original scope text + pasted client message
 *   - Output: JSON list of { text, classification, reason, estimatedHours }
 *     with the same Classification union as src/types/index.ts
 *   - Cost per analysis: TBD — read from the AWS console/bill, do not guess.
 */

import type { ClassifiedItem, Project } from "@/types";

export const BEDROCK_STATUS = "not-connected" as const;

/** Throws until Bedrock is configured. Callers must fall back to the
 *  rule-based classifier in src/lib/classify.ts. */
export async function classifyWithBedrock(
  _message: string,
  _project: Project,
): Promise<ClassifiedItem[]> {
  throw new Error(
    "Bedrock is not connected yet. Use classifyItems() from src/lib/classify.ts (rule-based placeholder).",
  );
}
