import { z } from "zod";

export const userRatingSchema = z.object({
  average: z.number(),
  count: z.number().int().nonnegative(),
  myRating: z.number().int().min(1).max(5).nullable(),
  myReviewText: z.string().nullable(),
});

export type UserRating = z.infer<typeof userRatingSchema>;

export const userReviewSchema = z.object({
  id: z.string().uuid(),
  score: z.number().int().min(1).max(5),
  text: z.string().nullable(),
  reviewerName: z.string(),
  reviewerImage: z.string().nullable(),
  createdAt: z.string(),
});

export const userReviewsSchema = z.object({
  reviews: z.array(userReviewSchema),
});

export type UserReview = z.infer<typeof userReviewSchema>;
export type UserReviews = z.infer<typeof userReviewsSchema>;

export const rateUserPayloadSchema = z.object({
  targetUserId: z.string().min(1),
  score: z.number().int().min(1).max(5),
  text: z.string().nullable().optional(),
});

export type RateUserPayload = z.infer<typeof rateUserPayloadSchema>;
