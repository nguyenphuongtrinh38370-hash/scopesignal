/**
 * LOCAL DEMO STORE — browser localStorage only.
 *
 * This is a stand-in for Amplify Data. There is NO cloud database, NO
 * auth and NO sharing yet: data lives in the visitor's own browser.
 * After the Amplify backend exists, replace these functions with
 * Amplify Data client calls (amplify/data/resource.ts).
 */

import type { ChangeOrder, Project } from "@/types";

const PROJECTS_KEY = "scopesignal.projects.v1";
const ORDERS_KEY = "scopesignal.change-orders.v1";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function listProjects(): Project[] {
  return read<Project[]>(PROJECTS_KEY, []);
}

export function getProject(id: string): Project | undefined {
  return listProjects().find((p) => p.id === id);
}

export function saveProject(project: Project): void {
  const all = listProjects().filter((p) => p.id !== project.id);
  write(PROJECTS_KEY, [...all, project]);
}

export function listChangeOrders(projectId?: string): ChangeOrder[] {
  const all = read<ChangeOrder[]>(ORDERS_KEY, []);
  return projectId ? all.filter((o) => o.projectId === projectId) : all;
}

export function getChangeOrder(id: string): ChangeOrder | undefined {
  return listChangeOrders().find((o) => o.id === id);
}

export function getChangeOrderByToken(token: string): ChangeOrder | undefined {
  return listChangeOrders().find((o) => o.token === token);
}

export function saveChangeOrder(order: ChangeOrder): void {
  const all = listChangeOrders().filter((o) => o.id !== order.id);
  write(ORDERS_KEY, [...all, order]);
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function newToken(): string {
  return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
}
