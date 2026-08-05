import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { listingKeys, listingsSchema } from "@/entities/listing";
import { getQueryClient } from "@/shared/lib/get-query-client";
import { getSourceApiClient } from "@/shared/api";
import { CardsBoard } from "@/widgets/cards-board";

type UserProfilePageProps = {
  params: Promise<{ userId: string }>;
};

export default async function UserProfilePage({
  params,
}: UserProfilePageProps) {
  const { userId } = await params;
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: listingKeys.byAuthor(userId),
    queryFn: async () => {
      const { data } = await getSourceApiClient().get<unknown>("listings", {
        params: { authorUserId: userId },
      });

      return listingsSchema.parse(data);
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CardsBoard authorUserId={userId} embedded />
    </HydrationBoundary>
  );
}
