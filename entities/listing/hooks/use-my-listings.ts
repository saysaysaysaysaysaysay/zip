"use client";

import { useQuery } from "@tanstack/react-query";

import { authClient } from "@/lib/auth-client";

import { getListings } from "../api/listings-api";
import { listingKeys } from "../api/listings.keys";

export function useMyListings() {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  return useQuery({
    queryKey: listingKeys.mine(),
    queryFn: () => getListings({ mine: true }),
    enabled: !isSessionPending && isAuthenticated,
  });
}
