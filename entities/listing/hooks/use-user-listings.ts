"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { getListings } from "../api/listings-api";
import { listingKeys } from "../api/listings.keys";

export function useUserListings(authorUserId: string | undefined) {
  return useInfiniteQuery({
    queryKey: listingKeys.byAuthor(authorUserId ?? ""),
    queryFn: ({ pageParam }) =>
      getListings({
        authorUserId: authorUserId!,
        cursor: pageParam,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: Boolean(authorUserId),
  });
}
