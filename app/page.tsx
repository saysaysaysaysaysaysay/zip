import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getListings, listingKeys } from "@/entities/listing";
import { AppHeader } from "@/widgets/app-header";
import { CardsBoard } from "@/widgets/cards-board";
import { CardsSearch } from "@/widgets/cards-search";
import { getQueryClient } from "@/shared/lib/get-query-client";

import styles from "./page.module.scss";

export default async function Home() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: listingKeys.all,
    queryFn: getListings,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className={styles.page}>
        <AppHeader />
        <div className={styles.search}>
          <CardsSearch />
        </div>
        <CardsBoard />
      </div>
    </HydrationBoundary>
  );
}
