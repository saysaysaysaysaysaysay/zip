import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { getUserProfile } from "@/entities/user";
import { auth } from "@/lib/auth";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";
import { AppHeader } from "@/widgets/app-header";
import { ProfileShell } from "@/widgets/profile-shell";

import styles from "./layout.module.scss";

type UserProfileLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ userId: string }>;
};

export default async function UserProfileLayout({
  children,
  params,
}: UserProfileLayoutProps) {
  const { userId } = await params;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user?.id === userId) {
    redirect(PROFILE_ROUTES.listings);
  }

  const user = await getUserProfile(userId);

  if (!user) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <div className={styles.stickyTop}>
        <AppHeader />
      </div>
      <ProfileShell
        user={{
          id: user.id,
          name: user.name,
          image: user.image,
        }}
        variant="public"
      >
        {children}
      </ProfileShell>
    </div>
  );
}
