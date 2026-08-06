"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { authClient } from "@/lib/auth-client";

import { getListings } from "../api/listings-api";
import { listingKeys } from "../api/listings.keys";

export function useMyListings() {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  return useInfiniteQuery({
    queryKey: listingKeys.mine(),
    queryFn: ({ pageParam }) =>
      getListings({
        mine: true,
        cursor: pageParam,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !isSessionPending && isAuthenticated,
  });
}
