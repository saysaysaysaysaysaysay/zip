import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { AppHeader } from "@/widgets/app-header";
import { ProfileShell } from "@/widgets/profile-shell";

import styles from "./layout.module.scss";

type ProfileLayoutProps = {
  children: React.ReactNode;
};

export default async function ProfileLayout({ children }: ProfileLayoutProps) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <div className={styles.page}>
      <div className={styles.stickyTop}>
        <AppHeader />
      </div>
      <ProfileShell user={session?.user ?? null} variant="own">
        {children}
      </ProfileShell>
    </div>
  );
}
