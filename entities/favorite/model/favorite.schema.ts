import { z } from "zod";

export const favoriteIdsSchema = z.object({
  listingIds: z.array(z.string().uuid()),
});

export type FavoriteIds = z.infer<typeof favoriteIdsSchema>;
