export const userRatingKeys = {
  all: ["user-ratings"] as const,
  byUser: (userId: string) => [...userRatingKeys.all, userId] as const,
  reviews: (userId: string) =>
    [...userRatingKeys.all, userId, "reviews"] as const,
};
