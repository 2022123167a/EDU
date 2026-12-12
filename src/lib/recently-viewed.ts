export interface RecentUniEntry {
  slug: string;
  name: string;
  locationText: string;
  typeBadge: string;
  lang: string;
}

const STORAGE_KEY = "edugate_recent_unis_v1";
const EVENT_NAME = "edugate-recent-change";
const MAX_ITEMS = 4;

export function readRecentUnis(): RecentUniEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_ITEMS) : [];
  } catch {
    return [];
  }
}

export function pushRecentUni(entry: RecentUniEntry): void {
  if (typeof window === "undefined") return;
  try {
    const existing = readRecentUnis().filter((x) => x.slug !== entry.slug);
    const next = [entry, ...existing].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }));
  } catch {
    // ignore storage errors
  }
}

export function clearRecentUnis(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: [] }));
  } catch {
    // ignore
  }
}

export function subscribeRecentUnis(cb: (items: RecentUniEntry[]) => void): () => void {
  const handler = () => cb(readRecentUnis());
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}
