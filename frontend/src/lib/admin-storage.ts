
import type { AdminRecord } from "./admin-data";

export function loadRecords(key: string, fallback: AdminRecord[]): AdminRecord[] {
  if (typeof window === "undefined") return fallback;

  try {
    const saved = window.localStorage.getItem(key);
    if (!saved) return fallback;

    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as AdminRecord[]) : fallback;
  } catch {
    return fallback;
  }
}

export function saveRecords(key: string, records: AdminRecord[]): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(key, JSON.stringify(records));
  } catch {
    console.error("Data tidak dapat disimpan di browser.");
  }
}

export function resetRecords(key: string): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(key);
  }
}
