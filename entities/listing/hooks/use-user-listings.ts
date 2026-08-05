"use client";

import { useQuery } from "@tanstack/react-query";

import { getListings } from "../api/listings-api";
import { listingKeys } from "../api/listings.keys";

export function useUserListings(authorUserId: string | undefined) {
  return useQuery({
    queryKey: listingKeys.byAuthor(authorUserId ?? ""),
    queryFn: () => getListings({ authorUserId: authorUserId! }),
    enabled: Boolean(authorUserId),
  });
}
