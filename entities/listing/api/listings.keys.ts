export type ListingsQuery = {
  mine?: boolean;
  authorUserId?: string;
};

export const listingKeys = {
  all: ["listings"] as const,
  list: (query: ListingsQuery = {}) =>
    [...listingKeys.all, "list", query] as const,
  mine: () => listingKeys.list({ mine: true }),
  byAuthor: (authorUserId: string) =>
    listingKeys.list({ authorUserId }),
};
