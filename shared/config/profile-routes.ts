export const PROFILE_ROUTES = {
  account: "/profile",
  listings: "/profile/listings",
  favorites: "/profile/favorites",
} as const;

export function getUserProfilePath(userId: string) {
  return `/users/${userId}`;
}
