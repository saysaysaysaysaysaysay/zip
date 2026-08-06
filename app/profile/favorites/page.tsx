import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { CardsBoard } from "@/widgets/cards-board";
import { getQueryClient } from "@/shared/lib/get-query-client";

export default async function ProfileFavoritesPage() {
  const queryClient = getQueryClient();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CardsBoard onlyFavorites embedded />
    </HydrationBoundary>
  );
}
