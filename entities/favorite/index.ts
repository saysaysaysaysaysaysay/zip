export {
  addFavorite,
  getFavoriteIds,
  removeFavorite,
} from "./api/favorites-api";
export { favoriteKeys } from "./api/favorites.keys";
export { useFavoriteIds } from "./hooks/use-favorite-ids";
export { useToggleFavorite } from "./hooks/use-toggle-favorite";
export type { FavoriteIds } from "./model/favorite.schema";
export { favoriteIdsSchema } from "./model/favorite.schema";
