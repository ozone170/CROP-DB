import type { GeneratedCropPlan, ScanHistoryItem } from "../types";

const SCANS_KEY = "krishi_scan_history_v1";
const PLANS_KEY = "krishi_plan_history_v1";
const MAX_ITEMS = 12;

function readJsonArray<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonArray<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items.slice(0, MAX_ITEMS)));
  } catch {
    // Ignore storage quota errors cleanly in demo mode
  }
}

export function getScanHistory(): ScanHistoryItem[] {
  return readJsonArray<ScanHistoryItem>(SCANS_KEY);
}

export function saveScanToHistory(item: ScanHistoryItem): ScanHistoryItem[] {
  const existing = getScanHistory().filter((s) => s.id !== item.id);
  const updated = [item, ...existing].slice(0, MAX_ITEMS);
  writeJsonArray(SCANS_KEY, updated);
  return updated;
}

export function getPlanHistory(): GeneratedCropPlan[] {
  return readJsonArray<GeneratedCropPlan>(PLANS_KEY);
}

export function savePlanToHistory(plan: GeneratedCropPlan): GeneratedCropPlan[] {
  const existing = getPlanHistory().filter((p) => p.id !== plan.id);
  const updated = [plan, ...existing].slice(0, MAX_ITEMS);
  writeJsonArray(PLANS_KEY, updated);
  return updated;
}

export function clearAllHistory(): void {
  try {
    window.localStorage.removeItem(SCANS_KEY);
    window.localStorage.removeItem(PLANS_KEY);
  } catch {
    // Ignore
  }
}
