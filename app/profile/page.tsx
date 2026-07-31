import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { headers } from "next/headers";

import { listingKeys, listingsSchema } from "@/entities/listing";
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
    await queryClient.prefetchQuery({
      queryKey: listingKeys.mine(),
      queryFn: async () => {
        const { data } = await getSourceApiClient().get<unknown>("listings", {
          params: { authorUserId: session.user.id },
        });

        return listingsSchema.parse(data);
      },
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CardsBoard onlyMine embedded />
    </HydrationBoundary>
  );
}
