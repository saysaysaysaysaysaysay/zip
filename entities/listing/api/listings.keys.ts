export type ListingsQuery = {
  mine?: boolean;
  authorUserId?: string;
  categorySlug?: string;
  subcategorySlug?: string;
  ids?: string[];
  q?: string;
  cursor?: string;
  limit?: number;
};

export const listingKeys = {
  all: ["listings"] as const,
  list: (query: ListingsQuery = {}) => {
    const { cursor: _cursor, limit: _limit, ids, ...rest } = query;
    const filters =
      ids !== undefined ? { ...rest, ids: [...ids].sort() } : rest;

    return [...listingKeys.all, "list", filters] as const;
  },
  mine: () => listingKeys.list({ mine: true }),
  byAuthor: (authorUserId: string) => listingKeys.list({ authorUserId }),
  byCategory: (categorySlug: string) => listingKeys.list({ categorySlug }),
  bySubcategory: (subcategorySlug: string) =>
    listingKeys.list({ subcategorySlug }),
  byIds: (ids: string[]) => listingKeys.list({ ids }),
};
