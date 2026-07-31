"use client";

import { useQuery } from "@tanstack/react-query";

import { authClient } from "@/lib/auth-client";

import { getFavoriteIds } from "../api/favorites-api";
import { favoriteKeys } from "../api/favorites.keys";

export function useFavoriteIds() {
  const { data: session, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(session?.user);

  return useQuery({
    queryKey: favoriteKeys.ids(),
    queryFn: getFavoriteIds,
    enabled: !isPending && isAuthenticated,
  });
}
