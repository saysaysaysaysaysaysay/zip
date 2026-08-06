const SESSION_KEY_PREFIX = "zip-listing-view:";

export function getUncountedListingIds(ids: string[]): string[] {
  const unique = [...new Set(ids.filter(Boolean))];

  try {
    return unique.filter(
      (id) => !window.sessionStorage.getItem(`${SESSION_KEY_PREFIX}${id}`),
    );
  } catch {
    return unique;
  }
}

export function markListingIdsCounted(ids: string[]): void {
  try {
    for (const id of ids) {
      window.sessionStorage.setItem(`${SESSION_KEY_PREFIX}${id}`, "1");
    }
  } catch {
    // ignore
  }
}

export function unmarkListingIdsCounted(ids: string[]): void {
  try {
    for (const id of ids) {
      window.sessionStorage.removeItem(`${SESSION_KEY_PREFIX}${id}`);
    }
  } catch {
    // ignore
  }
}
