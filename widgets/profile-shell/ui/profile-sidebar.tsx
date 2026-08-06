"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, LogOut, Package, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserRating, useUserRating } from "@/entities/user-rating";
import { RateUserForm } from "@/features/rate-user";
import { authClient } from "@/lib/auth-client";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

import styles from "./profile-sidebar.module.scss";

type ProfileSidebarUser = {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type ProfileSidebarProps = {
  user: ProfileSidebarUser | null;
  variant?: "own" | "public";
};

const NAV_ITEMS = [
  {
    href: PROFILE_ROUTES.account,
    label: "Профиль",
    icon: UserRound,
    match: (pathname: string) => pathname === PROFILE_ROUTES.account,
  },
  {
    href: PROFILE_ROUTES.listings,
    label: "Мои объявления",
    icon: Package,
    match: (pathname: string) =>
      pathname === PROFILE_ROUTES.listings ||
      pathname.startsWith(`${PROFILE_ROUTES.listings}/`),
  },
  {
    href: PROFILE_ROUTES.favorites,
    label: "Избранное",
    icon: Heart,
    match: (pathname: string) => pathname.startsWith(PROFILE_ROUTES.favorites),
  },
] as const;

export function ProfileSidebar({
  user,
  variant = "own",
}: ProfileSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: rating } = useUserRating(user?.id ?? undefined);
  const isOwn = variant === "own";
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
    <aside
      className={`${styles.sidebar} ${isOwn ? styles.sidebarDesktopOnly : ""}`}
    >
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
          {isOwn && user?.email ? (
            <p className={styles.email}>{user.email}</p>
          ) : null}
          {user?.id ? (
            <div className={styles.rating}>
              <UserRating
                userId={user.id}
                average={rating?.average ?? 0}
                count={rating?.count ?? 0}
              />
            </div>
          ) : null}
          {!isOwn && user?.id ? (
            <RateUserForm targetUserId={user.id} />
          ) : null}
        </div>
      </div>

      {isOwn ? (
        <>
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
        </>
      ) : null}
    </aside>
  );
}
