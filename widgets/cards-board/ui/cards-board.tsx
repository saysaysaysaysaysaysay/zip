"use client";

import { useEffect, useRef, useState } from "react";

import { Spinner } from "@/components/ui/spinner";
import { useFavoriteIds } from "@/entities/favorite";
import {
  ListingCard,
  useListings,
  useMyListings,
  useRecordListingViews,
  useUserListings,
  type Listing,
} from "@/entities/listing";
import { FavoriteButton } from "@/features/toggle-favorite";
import { authClient } from "@/lib/auth-client";

import styles from "./cards-board.module.scss";

type CardsBoardProps = {
  onlyFavorites?: boolean;
  onlyMine?: boolean;
  authorUserId?: string;
  categorySlug?: string;
  subcategorySlug?: string;
  q?: string;
  embedded?: boolean;
};

function boardClassName(embedded?: boolean) {
  return embedded ? `${styles.board} ${styles.boardEmbedded}` : styles.board;
}

function loadingClassName(embedded?: boolean) {
  return embedded
    ? `${styles.loading} ${styles.loadingEmbedded}`
    : styles.loading;
}

function flattenPages(
  pages: Array<{ items: Listing[] }> | undefined,
): Listing[] {
  return pages?.flatMap((page) => page.items) ?? [];
}

function CardsGrid({ listings }: { listings: Listing[] }) {
  useRecordListingViews(listings.map((listing) => listing.id));

  return (
    <section className={styles.grid}>
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          action={<FavoriteButton listingId={listing.id} />}
        />
      ))}
    </section>
  );
}

function LoadMoreSentinel({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}: {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
}) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = sentinelRef.current;

    if (!node || !hasNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry?.isIntersecting && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (!hasNextPage && !isFetchingNextPage) {
    return null;
  }

  return (
    <div ref={sentinelRef} className={styles.sentinel}>
      {isFetchingNextPage ? <Spinner /> : null}
    </div>
  );
}

function FavoritesCardsBoard({ embedded }: { embedded?: boolean }) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const {
    data: favorites,
    isPending: isFavoritesPending,
    isError: isFavoritesError,
  } = useFavoriteIds();
  const [pinnedFavoriteIds, setPinnedFavoriteIds] = useState<string[] | null>(
    null,
  );

  useEffect(() => {
    if (pinnedFavoriteIds !== null || !favorites) {
      return;
    }

    setPinnedFavoriteIds(favorites.listingIds);
  }, [favorites, pinnedFavoriteIds]);

  const favoriteIds = pinnedFavoriteIds ?? [];
  const {
    data,
    isPending: isListingsPending,
    isError: isListingsError,
  } = useListings({
    ids: favoriteIds,
  });

  if (isSessionPending) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <p className={styles.empty}>
        Войдите в аккаунт, чтобы видеть избранное.
      </p>
    );
  }

  if (isFavoritesPending || pinnedFavoriteIds === null) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (favoriteIds.length === 0) {
    return (
      <div className={boardClassName(embedded)}>
        <p className={styles.empty}>В избранном пока ничего нет.</p>
      </div>
    );
  }

  if (isListingsPending) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (isFavoritesError || isListingsError) {
    return <p className={styles.empty}>Не удалось загрузить избранное.</p>;
  }

  const pinnedIds = new Set(favoriteIds);
  const favoriteListings = flattenPages(data?.pages).filter((listing) =>
    pinnedIds.has(listing.id),
  );

  return (
    <div className={boardClassName(embedded)}>
      {favoriteListings.length === 0 ? (
        <p className={styles.empty}>В избранном пока ничего нет.</p>
      ) : (
        <CardsGrid listings={favoriteListings} />
      )}
    </div>
  );
}

function MyListingsCardsBoard({ embedded }: { embedded?: boolean }) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const {
    data,
    isPending: isListingsPending,
    isError: isListingsError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useMyListings();

  if (isSessionPending) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <p className={styles.empty}>
        Войдите в аккаунт, чтобы видеть свои объявления.
      </p>
    );
  }

  if (isListingsPending) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (isListingsError) {
    return (
      <p className={styles.empty}>Не удалось загрузить объявления.</p>
    );
  }

  const listings = flattenPages(data?.pages);

  return (
    <div className={boardClassName(embedded)}>
      {listings.length === 0 ? (
        <p className={styles.empty}>У вас пока нет объявлений.</p>
      ) : (
        <>
          <CardsGrid listings={listings} />
          <LoadMoreSentinel
            hasNextPage={Boolean(hasNextPage)}
            isFetchingNextPage={isFetchingNextPage}
            fetchNextPage={() => {
              void fetchNextPage();
            }}
          />
        </>
      )}
    </div>
  );
}

function AuthorListingsCardsBoard({
  authorUserId,
  embedded,
}: {
  authorUserId: string;
  embedded?: boolean;
}) {
  const {
    data,
    isPending: isListingsPending,
    isError: isListingsError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useUserListings(authorUserId);

  if (isListingsPending) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (isListingsError) {
    return (
      <p className={styles.empty}>Не удалось загрузить объявления.</p>
    );
  }

  const listings = flattenPages(data?.pages);

  return (
    <div className={boardClassName(embedded)}>
      {listings.length === 0 ? (
        <p className={styles.empty}>У пользователя пока нет объявлений.</p>
      ) : (
        <>
          <CardsGrid listings={listings} />
          <LoadMoreSentinel
            hasNextPage={Boolean(hasNextPage)}
            isFetchingNextPage={isFetchingNextPage}
            fetchNextPage={() => {
              void fetchNextPage();
            }}
          />
        </>
      )}
    </div>
  );
}

export function CardsBoard({
  onlyFavorites = false,
  onlyMine = false,
  authorUserId,
  categorySlug,
  subcategorySlug,
  q,
  embedded = false,
}: CardsBoardProps) {
  const searchQuery = q?.trim();

  const listingsQuery = searchQuery
    ? { q: searchQuery }
    : subcategorySlug
      ? { subcategorySlug }
      : categorySlug
        ? { categorySlug }
        : {};

  const {
    data,
    isPending: isListingsPending,
    isError: isListingsError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useListings(listingsQuery);

  if (onlyFavorites) {
    return <FavoritesCardsBoard embedded={embedded} />;
  }

  if (onlyMine) {
    return <MyListingsCardsBoard embedded={embedded} />;
  }

  if (authorUserId) {
    return (
      <AuthorListingsCardsBoard
        authorUserId={authorUserId}
        embedded={embedded}
      />
    );
  }

  if (isListingsPending) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (isListingsError) {
    return <p className={styles.empty}>Не удалось загрузить объявления.</p>;
  }

  const listings = flattenPages(data?.pages);

  return (
    <div className={boardClassName(embedded)}>
      {listings.length === 0 ? (
        <p className={styles.empty}>
          {searchQuery
            ? `По запросу «${searchQuery}» ничего не найдено.`
            : "Пока нет объявлений."}
        </p>
      ) : (
        <>
          <CardsGrid listings={listings} />
          <LoadMoreSentinel
            hasNextPage={Boolean(hasNextPage)}
            isFetchingNextPage={isFetchingNextPage}
            fetchNextPage={() => {
              void fetchNextPage();
            }}
          />
        </>
      )}
    </div>
  );
}
