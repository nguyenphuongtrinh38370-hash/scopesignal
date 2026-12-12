/**
 * Amplify Data — PLACEHOLDER.
 *
 * Real definition is created by `amplifygen3` on the developer's machine
 * (see STATUS.md). Intended models, mirroring src/types/index.ts:
 *
 *   Project      — id, owner, name, clientName, scopeText,
 *                  revisionsIncluded, deliveryDate, hourlyRate
 *   ChangeOrder  — id, projectId, token, clientMessage, items (JSON),
 *                  extraHours, suggestedPrice, originalDeliveryDate,
 *                  newDeliveryDate, status, decidedAt, clientNote
 *
 * The client confirmation page (/confirm/[token]) reads a ChangeOrder by
 * its public token; that read must be public, everything else
 * owner-only. Do not hand-edit this file into a fake backend — replace
 * it with the generated resource when the backend exists.
 */

// import { a, defineData, type ClientSchema } from "@aws-amplify/backend"; // (uncomment with the schema below)

// TODO: uncomment after `npm install @aws-amplify/backend` and backend init.
// const schema = a.schema({
//   Project: a.model({
//     name: a.string().required(),
//     clientName: a.string().required(),
//     scopeText: a.string().required(),
//     revisionsIncluded: a.integer().required(),
//     deliveryDate: a.date().required(),
//     hourlyRate: a.float().required(),
//   }).authorization((allow) => [allow.owner()]),
//   ChangeOrder: a.model({
//     projectId: a.id().required(),
//     token: a.string().required(),
//     clientMessage: a.string().required(),
//     items: a.json(),
//     extraHours: a.float().required(),
//     suggestedPrice: a.float().required(),
//     originalDeliveryDate: a.date().required(),
//     newDeliveryDate: a.date().required(),
//     status: a.string().required(),
//     decidedAt: a.datetime(),
//     clientNote: a.string(),
//   }).authorization((allow) => [
//     allow.owner(),
//     allow.publicApiKey().to(["read"]),
//   ]),
// });
// export type Schema = ClientSchema<typeof schema>;
// export const data = defineData({ schema });
