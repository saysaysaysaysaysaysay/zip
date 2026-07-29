"use client";

import { CardItem } from "@/entities/card";
import { useListings } from "@/entities/listing";

import styles from "./cards-board.module.scss";

export function CardsBoard() {
  const { data: listings = [], isPending, isError } = useListings();

  if (isPending) {
    return <p className={styles.empty}>Загрузка объявлений...</p>;
  }

  if (isError) {
    return <p className={styles.empty}>Не удалось загрузить объявления.</p>;
  }

  return (
    <div className={styles.board}>
      {listings.length === 0 ? (
        <p className={styles.empty}>Пока нет объявлений.</p>
      ) : (
        <section className={styles.grid}>
          {listings.map((listing) => (
            <CardItem key={listing.id} listing={listing} />
          ))}
        </section>
      )}
    </div>
  );
}
