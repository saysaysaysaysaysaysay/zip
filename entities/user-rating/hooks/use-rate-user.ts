"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { rateUser } from "../api/user-ratings-api";
import { userRatingKeys } from "../api/user-ratings.keys";
import type { RateUserPayload, UserRating } from "../model/user-rating.schema";

type RateUserInput = {
  score: number;
  text?: string | null;
};

export function useRateUser(targetUserId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ score, text }: RateUserInput) =>
      rateUser({ targetUserId, score, text } satisfies RateUserPayload),
    onMutate: async ({ score, text }) => {
      const queryKey = userRatingKeys.byUser(targetUserId);

      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<UserRating>(queryKey);

      if (previous) {
        const isNewRating = previous.myRating === null;
        const nextCount = isNewRating ? previous.count + 1 : previous.count;
        const totalScore =
          previous.average * previous.count -
          (previous.myRating ?? 0) +
          score;
        const nextAverage =
          nextCount > 0
            ? Number((totalScore / nextCount).toFixed(1))
            : 0;

        queryClient.setQueryData<UserRating>(queryKey, {
          average: nextAverage,
          count: nextCount,
          myRating: score,
          myReviewText: text?.trim() ? text.trim() : null,
        });
      }

      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(
          userRatingKeys.byUser(targetUserId),
          context.previous,
        );
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(userRatingKeys.byUser(targetUserId), data);
      queryClient.invalidateQueries({
        queryKey: userRatingKeys.reviews(targetUserId),
      });
    },
  });
}
