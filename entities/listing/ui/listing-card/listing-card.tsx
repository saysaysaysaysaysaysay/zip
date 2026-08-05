import type { ReactNode } from "react";
import Link from "next/link";

import { formatListingPrice } from "../../lib/format-listing-price";
import type { Listing } from "../../model/listing.schema";
import { ListingCardGallery } from "./listing-card-gallery/listing-card-gallery";

import styles from "./listing-card.module.scss";

type ListingCardProps = {
  listing: Listing;
  action?: ReactNode;
};

export function ListingCard({ listing, action }: ListingCardProps) {
  const title = listing.title.trim() || "Без названия";
  const href = `/listings/${listing.id}`;

  return (
    <article className={styles.card}>
      <Link href={href} className={styles.mediaLink}>
        <div className={styles.media}>
          <ListingCardGallery photoUrls={listing.photoUrls} title={title} />
        </div>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <Link href={href} className={styles.titleLink}>
            <h2 className={styles.title}>{title}</h2>
          </Link>
          <p className={styles.price}>{formatListingPrice(listing.price)}</p>
        </div>
        {action}
      </div>
    </article>
  );
}
