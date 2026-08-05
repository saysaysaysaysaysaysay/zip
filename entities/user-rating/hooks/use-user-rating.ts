"use client";

import { useQuery } from "@tanstack/react-query";

import { getUserRating } from "../api/user-ratings-api";
import { userRatingKeys } from "../api/user-ratings.keys";

export function useUserRating(userId: string | undefined) {
  return useQuery({
    queryKey: userRatingKeys.byUser(userId ?? ""),
    queryFn: () => getUserRating(userId!),
    enabled: Boolean(userId),
  });
}
