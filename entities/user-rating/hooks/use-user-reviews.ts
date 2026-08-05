"use client";

import { useQuery } from "@tanstack/react-query";

import { getUserReviews } from "../api/user-ratings-api";
import { userRatingKeys } from "../api/user-ratings.keys";

export function useUserReviews(userId: string | undefined, enabled = true) {
  return useQuery({
    queryKey: userRatingKeys.reviews(userId ?? ""),
    queryFn: () => getUserReviews(userId!),
    enabled: Boolean(userId) && enabled,
  });
}
