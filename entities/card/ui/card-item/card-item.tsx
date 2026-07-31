import type { ReactNode } from "react";
import Link from "next/link";

import type { Listing } from "@/entities/listing";
import { formatListingPrice } from "@/entities/listing";
import { FavoriteButton } from "@/features/toggle-favorite";

import { CardItemGallery } from "./card-item-gallery/card-item-gallery";
import styles from "./card-item.module.scss";

type CardItemProps = {
  listing: Listing;
  footerAction?: ReactNode;
};

export function CardItem({ listing }: CardItemProps) {
  const title = listing.title.trim() || "Без названия";
  const href = `/listings/${listing.id}`;

  return (
    <article className={styles.card}>
      <Link href={href} className={styles.mediaLink}>
        <div className={styles.media}>
          <CardItemGallery photoUrls={listing.photoUrls} title={title} />
        </div>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <Link href={href} className={styles.titleLink}>
            <h2 className={styles.title}>{title}</h2>
          </Link>
          <p className={styles.price}>{formatListingPrice(listing.price)}</p>
        </div>
        <FavoriteButton listingId={listing.id} />
      </div>
    </article>
  );
}
