import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { getListings, listingKeys } from "@/entities/listing";
import { getQueryClient } from "@/shared/lib/get-query-client";
import { CardsBoard } from "@/widgets/cards-board";
import { CategoriesBoard } from "@/widgets/categories-board";

import styles from "./page.module.scss";

type HomeProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { q } = await searchParams;
  const searchQuery = q?.trim() || undefined;
  const listingsQuery = searchQuery ? { q: searchQuery } : {};

  const queryClient = getQueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: listingKeys.list(listingsQuery),
    queryFn: ({ pageParam }) =>
      getListings({ ...listingsQuery, cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {searchQuery ? (
        <div className={styles.searchMeta}>
          <h1 className={styles.searchTitle}>
            Результаты по запросу «{searchQuery}»
          </h1>
        </div>
      ) : (
        <CategoriesBoard />
      )}
      <main className={styles.content}>
        <CardsBoard q={searchQuery} />
      </main>
    </HydrationBoundary>
  );
}
