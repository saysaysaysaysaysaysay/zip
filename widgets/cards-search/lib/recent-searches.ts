const STORAGE_KEY = "zip-recent-searches";
const MAX_RECENT_SEARCHES = 7;

export const MIN_SEARCH_LENGTH = 2;

export function readRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter((item) => item.length >= MIN_SEARCH_LENGTH)
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

export function writeRecentSearch(query: string): string[] {
  const next = [
    query,
    ...readRecentSearches().filter(
      (item) => item.toLowerCase() !== query.toLowerCase(),
    ),
  ].slice(0, MAX_RECENT_SEARCHES);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota / private mode
  }

  return next;
}
