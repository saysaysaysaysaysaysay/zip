"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, LogOut, Package } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

import styles from "./profile-sidebar.module.scss";

type ProfileSidebarUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type ProfileSidebarProps = {
  user: ProfileSidebarUser | null;
};

const NAV_ITEMS = [
  {
    href: PROFILE_ROUTES.listings,
    label: "Мои объявления",
    icon: Package,
    match: (pathname: string) => pathname === PROFILE_ROUTES.listings,
  },
  {
    href: PROFILE_ROUTES.favorites,
    label: "Избранное",
    icon: Heart,
    match: (pathname: string) => pathname.startsWith(PROFILE_ROUTES.favorites),
  },
] as const;

export function ProfileSidebar({ user }: ProfileSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const initials =
    user?.name?.charAt(0)?.toUpperCase() ||
    user?.email?.charAt(0)?.toUpperCase() ||
    "?";

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.identity}>
        <Avatar className={styles.avatar}>
          <AvatarImage
            src={user?.image || ""}
            alt={user?.name || user?.email || "Профиль"}
          />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className={styles.meta}>
          <p className={styles.name}>{user?.name || "Пользователь"}</p>
          {user?.email ? <p className={styles.email}>{user.email}</p> : null}
        </div>
      </div>

      <nav className={styles.nav} aria-label="Разделы профиля">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className={styles.navIcon} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        className={styles.signOut}
        onClick={handleSignOut}
      >
        <LogOut className={styles.navIcon} />
        Выйти
      </button>
    </aside>
  );
}
