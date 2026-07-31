import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getListings, listingKeys } from "@/entities/listing";
import { getQueryClient } from "@/shared/lib/get-query-client";
import { CardsBoard } from "@/widgets/cards-board";

export default async function ProfileFavoritesPage() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: listingKeys.list(),
    queryFn: () => getListings(),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CardsBoard onlyFavorites embedded />
    </HydrationBoundary>
  );
}
