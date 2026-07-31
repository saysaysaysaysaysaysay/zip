"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addFavorite,
  removeFavorite,
} from "../api/favorites-api";
import { favoriteKeys } from "../api/favorites.keys";
import type { FavoriteIds } from "../model/favorite.schema";

type ToggleFavoriteInput = {
  listingId: string;
  isFavorite: boolean;
};

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ listingId, isFavorite }: ToggleFavoriteInput) =>
      isFavorite ? removeFavorite(listingId) : addFavorite(listingId),
    onMutate: async ({ listingId, isFavorite }) => {
      await queryClient.cancelQueries({ queryKey: favoriteKeys.ids() });

      const previous = queryClient.getQueryData<FavoriteIds>(favoriteKeys.ids());
      const previousIds = previous?.listingIds ?? [];

      queryClient.setQueryData<FavoriteIds>(favoriteKeys.ids(), {
        listingIds: isFavorite
          ? previousIds.filter((id) => id !== listingId)
          : previousIds.includes(listingId)
            ? previousIds
            : [...previousIds, listingId],
      });

      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(favoriteKeys.ids(), context.previous);
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(favoriteKeys.ids(), data);
    },
  });
}
