export type Classification =
  | "in-scope"
  | "out-of-scope"
  | "new-feature"
  | "check-contract";

export interface ScopeItem {
  id: string;
  text: string;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  /** Original agreed scope, one item per line. */
  scopeText: string;
  /** Number of design revisions included in the contract. */
  revisionsIncluded: number;
  /** Original agreed delivery date, ISO yyyy-mm-dd. */
  deliveryDate: string;
  hourlyRate: number;
  createdAt: string;
}

export interface ClassifiedItem {
  id: string;
  text: string;
  classification: Classification;
  reason: string;
  /** Estimated extra hours. 0 when in scope or not yet priced. */
  estimatedHours: number;
  /** True when the item needs a human/contract review before pricing. */
  needsReview: boolean;
}

export interface ChangeOrder {
  id: string;
  projectId: string;
  token: string;
  clientMessage: string;
  items: ClassifiedItem[];
  extraHours: number;
  suggestedPrice: number;
  currency: "USD";
  originalDeliveryDate: string;
  newDeliveryDate: string;
  status: "draft" | "sent" | "approved" | "declined";
  createdAt: string;
  decidedAt?: string;
  clientNote?: string;
}

export const CLASSIFICATION_LABELS: Record<Classification, string> = {
  "in-scope": "In scope",
  "out-of-scope": "Out of scope",
  "new-feature": "New feature",
  "check-contract": "Check contract",
};
