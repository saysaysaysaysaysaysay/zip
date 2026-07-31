import type { ReactNode } from "react";

import { ProfileSidebar } from "./profile-sidebar";

import styles from "./profile-shell.module.scss";

type ProfileShellUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type ProfileShellProps = {
  user: ProfileShellUser | null;
  children: ReactNode;
};

export function ProfileShell({ user, children }: ProfileShellProps) {
  return (
    <div className={styles.shell}>
      <ProfileSidebar user={user} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
