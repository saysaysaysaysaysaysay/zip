"use client";

import { useState } from "react";

import { Rating } from "@/components/reui/rating";

import { formatReviewsCount } from "../../lib/format-reviews-count";
import { UserReviewsDialog } from "../user-reviews-dialog/user-reviews-dialog";

import styles from "./user-rating.module.scss";

type UserRatingProps = {
  userId: string;
  average: number;
  count: number;
};

export function UserRating({ userId, average, count }: UserRatingProps) {
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const reviewsLabel = formatReviewsCount(count);

  return (
    <>
      <div
        className={styles.root}
        aria-label={`Рейтинг ${average.toFixed(1)} из 5, ${reviewsLabel}`}
      >
        <Rating rating={average} size="sm" className={styles.stars} />
        {count > 0 ? (
          <button
            type="button"
            className={styles.countButton}
            onClick={() => setReviewsOpen(true)}
          >
            {reviewsLabel}
          </button>
        ) : (
          <span className={styles.countMuted}>{reviewsLabel}</span>
        )}
      </div>

      <UserReviewsDialog
        userId={userId}
        open={reviewsOpen}
        onOpenChange={setReviewsOpen}
      />
    </>
  );
}
