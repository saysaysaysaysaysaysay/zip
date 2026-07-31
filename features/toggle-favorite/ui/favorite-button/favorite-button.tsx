"use client";
import { useState, type MouseEvent } from "react";
import { Heart } from "lucide-react";

import { useFavoriteIds, useToggleFavorite } from "@/entities/favorite";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";

import styles from "./favorite-button.module.scss";

type FavoriteButtonProps = {
  listingId: string;
};

export function FavoriteButton({ listingId }: FavoriteButtonProps) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const { data: favorites } = useFavoriteIds();
  const toggleFavorite = useToggleFavorite();
  const [authOpen, setAuthOpen] = useState(false);

  const isFavorite = favorites?.listingIds.includes(listingId) ?? false;
  const isToggling =
    toggleFavorite.isPending &&
    toggleFavorite.variables?.listingId === listingId;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (!session?.user) {
      setAuthOpen(true);
      return;
    }

    if (isToggling) {
      return;
    }

    toggleFavorite.mutate({ listingId, isFavorite });
  };

  return (
    <>
      <button
        type="button"
        className={`${styles.button} ${isFavorite ? styles.buttonActive : ""}`}
        onClick={handleClick}
        disabled={isSessionPending || isToggling}
        aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
        aria-pressed={isFavorite}
      >
        <Heart
          className={styles.icon}
          fill={isFavorite ? "currentColor" : "none"}
        />
      </button>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
