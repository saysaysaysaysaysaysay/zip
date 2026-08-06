import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { ProfileAccount } from "@/widgets/profile-shell";

export default async function ProfileAccountPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return <ProfileAccount user={session?.user ?? null} />;
}
