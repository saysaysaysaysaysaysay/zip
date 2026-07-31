import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getListings, listingKeys } from "@/entities/listing";
import { getQueryClient } from "@/shared/lib/get-query-client";
import { CardsBoard } from "@/widgets/cards-board";
import { CategoriesBoard } from "@/widgets/categories-board";

import styles from "./page.module.scss";

export default async function Home() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: listingKeys.list(),
    queryFn: () => getListings(),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CategoriesBoard />
      <main className={styles.content}>
        <CardsBoard />
      </main>
    </HydrationBoundary>
  );
}
