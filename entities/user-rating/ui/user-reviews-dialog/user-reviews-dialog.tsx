"use client";

import { useState } from "react";

import { Rating } from "@/components/reui/rating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

import { useUserReviews } from "../../hooks/use-user-reviews";
import {
  formatReviewDate,
  formatReviewsCount,
} from "../../lib/format-reviews-count";

import styles from "./user-reviews-dialog.module.scss";

type UserReviewsDialogProps = {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UserReviewsDialog({
  userId,
  open,
  onOpenChange,
}: UserReviewsDialogProps) {
  const { data, isPending, isError } = useUserReviews(userId, open);
  const reviews = data?.reviews ?? [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className={styles.content}>
        <DialogTitle className="sr-only">Отзывы</DialogTitle>

        <div className={styles.list}>
          {isPending ? (
            <div className={styles.state}>
              <Spinner />
            </div>
          ) : null}

          {!isPending && isError ? (
            <p className={styles.stateText}>Не удалось загрузить отзывы.</p>
          ) : null}

          {!isPending && !isError && reviews.length === 0 ? (
            <p className={styles.stateText}>Отзывов пока нет.</p>
          ) : null}

          {!isPending && !isError
            ? reviews.map((review) => {
                const initials = review.reviewerName.charAt(0).toUpperCase();

                return (
                  <article key={review.id} className={styles.item}>
                    <div className={styles.itemHeader}>
                      <Avatar className={styles.avatar}>
                        <AvatarImage
                          src={review.reviewerImage || ""}
                          alt={review.reviewerName}
                        />
                        <AvatarFallback>{initials}</AvatarFallback>
                      </Avatar>

                      <div className={styles.itemMeta}>
                        <p className={styles.reviewerName}>
                          {review.reviewerName}
                        </p>
                        <div className={styles.itemRating}>
                          <Rating rating={review.score} size="sm" />
                          <time
                            className={styles.date}
                            dateTime={review.createdAt}
                          >
                            {formatReviewDate(review.createdAt)}
                          </time>
                        </div>
                      </div>
                    </div>

                    {review.text ? (
                      <p className={styles.text}>{review.text}</p>
                    ) : null}
                  </article>
                );
              })
            : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
