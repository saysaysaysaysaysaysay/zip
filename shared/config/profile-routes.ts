export const PROFILE_ROUTES = {
  listings: "/profile",
  favorites: "/profile/favorites",
} as const;

export function getUserProfilePath(userId: string) {
  return `/users/${userId}`;
}
