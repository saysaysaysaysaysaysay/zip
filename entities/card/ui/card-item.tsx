import Link from "next/link";

import type { Listing } from "@/entities/listing";

import { CardItemGallery } from "./card-item-gallery";
import styles from "./card-item.module.scss";

type CardItemProps = {
  listing: Listing;
};

export function CardItem({ listing }: CardItemProps) {
  const title = listing.title.trim() || "Без названия";

  return (
    <Link href={`/listings/${listing.id}`} className={styles.card}>
      <div className={styles.media}>
        <CardItemGallery photoUrls={listing.photoUrls} title={title} />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
      </div>
    </Link>
  );
}
