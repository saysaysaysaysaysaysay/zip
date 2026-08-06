"use client";

import { Eye } from "lucide-react";

import { useRecordListingViews } from "../../../hooks/use-record-listing-views";
import { formatListingViewsCount } from "../../../lib/format-listing-views-count";

import styles from "./listing-views.module.scss";

type ListingViewsProps = {
  listingId: string;
  count: number;
};

export function ListingViews({ listingId, count }: ListingViewsProps) {
  useRecordListingViews([listingId]);

  return (
    <p className={styles.views}>
      <Eye className={styles.icon} aria-hidden />
      <span>{formatListingViewsCount(count)}</span>
    </p>
  );
}
