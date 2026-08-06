import type { ReactNode } from "react";

import { ListingDetailsMedia } from "./listing-details-media/listing-details-media";
import { ListingViews } from "./listing-views/listing-views";
import { formatListingPrice } from "../../lib/format-listing-price";
import type { Listing } from "../../model/listing.schema";

import styles from "./listing-details.module.scss";

type ListingDetailsProps = {
  listing: Listing;
  aside?: ReactNode;
};

export function ListingDetails({ listing, aside }: ListingDetailsProps) {
  const title = listing.title.trim() || "Без названия";

  return (
    <article className={styles.article}>
      <div className={styles.layout}>
        <div className={styles.leftCol}>
          <div>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.price}>{formatListingPrice(listing.price)}</p>
          </div>
          <ListingDetailsMedia photoUrls={listing.photoUrls} title={title} />
          <section>
            <p className={styles.description}>{listing.description}</p>
            <ListingViews listingId={listing.id} count={listing.viewsCount} />
          </section>
        </div>

        {aside ? <div className={styles.sellerCol}>{aside}</div> : null}
      </div>
    </article>
  );
}
