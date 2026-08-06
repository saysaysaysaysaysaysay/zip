import { redirect } from "next/navigation";

import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

export default function MyListingsRedirectPage() {
  redirect(PROFILE_ROUTES.listings);
}
