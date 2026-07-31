import { apiClient } from "@/shared/api";

import {
  favoriteIdsSchema,
  type FavoriteIds,
} from "../model/favorite.schema";

export async function getFavoriteIds(): Promise<FavoriteIds> {
  const { data } = await apiClient.get<unknown>("favorites");

  return favoriteIdsSchema.parse(data);
}

export async function addFavorite(listingId: string): Promise<FavoriteIds> {
  const { data } = await apiClient.post<unknown>("favorites", { listingId });

  return favoriteIdsSchema.parse(data);
}

export async function removeFavorite(listingId: string): Promise<FavoriteIds> {
  const { data } = await apiClient.delete<unknown>(`favorites/${listingId}`);

  return favoriteIdsSchema.parse(data);
}
