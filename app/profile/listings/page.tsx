import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";

import { listingKeys, listingsPageSchema } from "@/entities/listing";
import { auth } from "@/lib/auth";
import { getQueryClient } from "@/shared/lib/get-query-client";
import { getSourceApiClient } from "@/shared/api";
import { CardsBoard } from "@/widgets/cards-board";

export default async function ProfileListingsPage() {
  const queryClient = getQueryClient();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    await queryClient.prefetchInfiniteQuery({
      queryKey: listingKeys.mine(),
      queryFn: async ({ pageParam }) => {
        const { data } = await getSourceApiClient().get<unknown>("listings", {
          params: {
            authorUserId: session.user.id,
            cursor: pageParam,
          },
        });

        return listingsPageSchema.parse(data);
      },
      initialPageParam: undefined as string | undefined,
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CardsBoard onlyMine embedded />
    </HydrationBoundary>
  );
}
