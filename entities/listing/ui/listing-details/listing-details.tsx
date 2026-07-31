import { ListingDetailsMedia } from "./listing-details-media/listing-details-media";
import { formatListingPrice } from "../../lib/format-listing-price";
import type { Listing } from "../../model/listing.schema";

import styles from "./listing-details.module.scss";

type ListingDetailsProps = {
  listing: Listing;
};

function formatListingDate(value: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function ListingDetails({ listing }: ListingDetailsProps) {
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
          </section>
        </div>

        <aside className={styles.sellerCol}>
          <p className={styles.sellerLabel}>Продавец</p>
          <p className={styles.sellerName}>{listing.authorName}</p>
          <p className={styles.sellerDate}>
            Опубликовано {formatListingDate(listing.createdAt)}
          </p>
        </aside>
      </div>
    </article>
  );
}
