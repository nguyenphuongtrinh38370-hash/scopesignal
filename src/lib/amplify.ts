/**
 * AMPLIFY CONFIG — PLACEHOLDER. NOT WIRED UP.
 *
 * Amplify Gen 3 backend definitions live in amplify/auth/resource.ts and
 * amplify/data/resource.ts (also placeholders). After `amplifygen3` creates
 * the real backend, this file should import the generated
 * `amplify_outputs.json` and call `Amplify.configure(outputs)`.
 *
 * Until then the app stores demo data in the browser (see src/lib/store.ts)
 * and has NO auth, NO cloud database, NO deployed backend.
 */

export const AMPLIFY_STATUS = "not-configured" as const;

export function configureAmplify(): void {
  // Intentionally a no-op until amplify_outputs.json exists.
  if (typeof window !== "undefined") {
    console.info("[ScopeSignal] Amplify not configured — running on local demo store.");
  }
}
