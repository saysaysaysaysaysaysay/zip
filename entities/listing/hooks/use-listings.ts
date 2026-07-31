"use client";

import { useQuery } from "@tanstack/react-query";

import { getListings } from "../api/listings-api";
import { listingKeys } from "../api/listings.keys";

export function useListings() {
  return useQuery({
    queryKey: listingKeys.list(),
    queryFn: () => getListings(),
  });
}
