"use client";

import { useEffect, useState } from "react";

import { Spinner } from "@/components/ui/spinner";
import { CardItem } from "@/entities/card";
import { useFavoriteIds } from "@/entities/favorite";
import {
  useListings,
  useMyListings,
  type Listing,
} from "@/entities/listing";
import { authClient } from "@/lib/auth-client";

import styles from "./cards-board.module.scss";

type CardsBoardProps = {
  onlyFavorites?: boolean;
  onlyMine?: boolean;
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

function CardsGrid({ listings }: { listings: Listing[] }) {
  return (
    <section className={styles.grid}>
      {listings.map((listing) => (
        <CardItem key={listing.id} listing={listing} />
      ))}
    </section>
  );
}

function FavoritesCardsBoard({ embedded }: { embedded?: boolean }) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const {
    data: listings = [],
    isPending: isListingsPending,
    isError: isListingsError,
  } = useListings();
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

  if (isListingsPending || isFavoritesPending || pinnedFavoriteIds === null) {
    return (
      <div className={loadingClassName(embedded)}>
        <Spinner />
      </div>
    );
  }

  if (isListingsError || isFavoritesError) {
    return <p className={styles.empty}>Не удалось загрузить избранное.</p>;
  }

  const pinnedIds = new Set(pinnedFavoriteIds);
  const favoriteListings = listings.filter((listing) =>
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
    data: listings = [],
    isPending: isListingsPending,
    isError: isListingsError,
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

  return (
    <div className={boardClassName(embedded)}>
      {listings.length === 0 ? (
        <p className={styles.empty}>У вас пока нет объявлений.</p>
      ) : (
        <CardsGrid listings={listings} />
      )}
    </div>
  );
}

export function CardsBoard({
  onlyFavorites = false,
  onlyMine = false,
  embedded = false,
}: CardsBoardProps) {
  const {
    data: listings = [],
    isPending: isListingsPending,
    isError: isListingsError,
  } = useListings();

  if (onlyFavorites) {
    return <FavoritesCardsBoard embedded={embedded} />;
  }

  if (onlyMine) {
    return <MyListingsCardsBoard embedded={embedded} />;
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

  return (
    <div className={boardClassName(embedded)}>
      {listings.length === 0 ? (
        <p className={styles.empty}>Пока нет объявлений.</p>
      ) : (
        <CardsGrid listings={listings} />
      )}
    </div>
  );
}
