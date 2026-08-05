import type { ReactNode } from "react";

import { ProfileSidebar } from "./profile-sidebar";

import styles from "./profile-shell.module.scss";

type ProfileShellUser = {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type ProfileShellProps = {
  user: ProfileShellUser | null;
  variant?: "own" | "public";
  children: ReactNode;
};

export function ProfileShell({
  user,
  variant = "own",
  children,
}: ProfileShellProps) {
  return (
    <div className={styles.shell}>
      <ProfileSidebar user={user} variant={variant} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
