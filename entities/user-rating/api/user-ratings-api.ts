import { apiClient } from "@/shared/api";

import {
  rateUserPayloadSchema,
  userRatingSchema,
  userReviewsSchema,
  type RateUserPayload,
  type UserRating,
  type UserReviews,
} from "../model/user-rating.schema";

export async function getUserRating(userId: string): Promise<UserRating> {
  const { data } = await apiClient.get<unknown>(`ratings/users/${userId}`);

  return userRatingSchema.parse(data);
}

export async function getUserReviews(userId: string): Promise<UserReviews> {
  const { data } = await apiClient.get<unknown>(
    `ratings/users/${userId}/reviews`,
  );

  return userReviewsSchema.parse(data);
}

export async function rateUser(payload: RateUserPayload): Promise<UserRating> {
  const body = rateUserPayloadSchema.parse(payload);
  const { data } = await apiClient.post<unknown>("ratings", body);

  return userRatingSchema.parse(data);
}
