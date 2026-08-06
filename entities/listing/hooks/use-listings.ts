"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { getListings } from "../api/listings-api";
import { listingKeys, type ListingsQuery } from "../api/listings.keys";

export function useListings(query: ListingsQuery = {}) {
  const { cursor: _cursor, ...filters } = query;
  const hasIdsFilter = filters.ids !== undefined;
  const enabled = !hasIdsFilter || filters.ids!.length > 0;

  return useInfiniteQuery({
    queryKey: listingKeys.list(filters),
    queryFn: ({ pageParam }) =>
      getListings({
        ...filters,
        cursor: pageParam,
        limit: 12,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled,
  });
}
