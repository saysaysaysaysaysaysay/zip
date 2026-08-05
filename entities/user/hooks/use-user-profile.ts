"use client";

import { useQuery } from "@tanstack/react-query";

import { getUserProfile } from "../api/users-api";
import { userKeys } from "../api/users.keys";

export function useUserProfile(userId: string | undefined) {
  return useQuery({
    queryKey: userKeys.profile(userId ?? ""),
    queryFn: () => getUserProfile(userId!),
    enabled: Boolean(userId),
  });
}
