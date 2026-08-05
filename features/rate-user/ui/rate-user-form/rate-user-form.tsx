"use client";

import { useEffect, useState } from "react";

import { Rating } from "@/components/reui/rating";
import { Textarea } from "@/components/ui/textarea";
import { useRateUser, useUserRating } from "@/entities/user-rating";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";

import styles from "./rate-user-form.module.scss";

type RateUserFormProps = {
  targetUserId: string;
};

export function RateUserForm({ targetUserId }: RateUserFormProps) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const { data: rating } = useUserRating(targetUserId);
  const rateUser = useRateUser(targetUserId);
  const [authOpen, setAuthOpen] = useState(false);
  const [reviewText, setReviewText] = useState("");

  const currentUserId = session?.user?.id;
  const isOwnProfile = currentUserId === targetUserId;

  useEffect(() => {
    setReviewText(rating?.myReviewText ?? "");
  }, [rating?.myReviewText]);

  if (isOwnProfile) {
    return null;
  }

  const selectedScore = rating?.myRating ?? 0;
  const isSubmitting = rateUser.isPending;
  const isDisabled = isSessionPending || isSubmitting;

  const submitRating = (score: number, text: string) => {
    rateUser.mutate({
      score,
      text: text.trim() ? text.trim() : null,
    });
  };

  const handleRate = (score: number) => {
    if (!session?.user) {
      setAuthOpen(true);
      return;
    }

    if (isSubmitting) {
      return;
    }

    submitRating(score, reviewText);
  };

  const handleReviewBlur = () => {
    if (!session?.user || selectedScore <= 0 || isSubmitting) {
      return;
    }

    const normalizedText = reviewText.trim();
    const savedText = rating?.myReviewText?.trim() ?? "";

    if (normalizedText === savedText) {
      return;
    }

    submitRating(selectedScore, reviewText);
  };

  return (
    <>
      <div className={styles.root}>
        <p className={styles.label}>
          {selectedScore > 0 ? "Ваша оценка" : "Оценить продавца"}
        </p>
        <Rating
          rating={selectedScore}
          editable={!isDisabled}
          onRatingChange={handleRate}
          className={isDisabled ? styles.ratingDisabled : undefined}
        />
        <Textarea
          value={reviewText}
          onChange={(event) => setReviewText(event.target.value)}
          onBlur={handleReviewBlur}
          placeholder="Комментарий (необязательно)"
          rows={3}
          disabled={isDisabled}
          className={styles.textarea}
        />
      </div>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
