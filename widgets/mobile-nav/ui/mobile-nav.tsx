"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Package, Search, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

import styles from "./mobile-nav.module.scss";

type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: typeof Search;
  requiresAuth?: boolean;
  isActive: (pathname: string) => boolean;
};

const NAV_ITEMS: NavItem[] = [
  {
    id: "search",
    label: "Поиск",
    href: "/",
    icon: Search,
    isActive: (pathname) =>
      pathname === "/" ||
      (!pathname.startsWith("/profile") &&
        !pathname.startsWith("/listings") &&
        !pathname.startsWith("/users") &&
        !pathname.startsWith("/favorites") &&
        !pathname.startsWith("/my-listings") &&
        !pathname.startsWith("/privacy") &&
        !pathname.startsWith("/consent") &&
        !pathname.startsWith("/terms")),
  },
  {
    id: "favorites",
    label: "Избранное",
    href: PROFILE_ROUTES.favorites,
    icon: Heart,
    requiresAuth: true,
    isActive: (pathname) =>
      pathname === PROFILE_ROUTES.favorites ||
      pathname.startsWith(`${PROFILE_ROUTES.favorites}/`) ||
      pathname === "/favorites",
  },
  {
    id: "listings",
    label: "Объявления",
    href: PROFILE_ROUTES.listings,
    icon: Package,
    requiresAuth: true,
    isActive: (pathname) =>
      pathname === PROFILE_ROUTES.listings ||
      pathname.startsWith(`${PROFILE_ROUTES.listings}/`) ||
      pathname === "/my-listings",
  },
  {
    id: "profile",
    label: "Профиль",
    href: PROFILE_ROUTES.account,
    icon: UserRound,
    requiresAuth: true,
    isActive: (pathname) => pathname === PROFILE_ROUTES.account,
  },
];

type MobileNavUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type MobileNavProps = {
  initialLoggedIn?: boolean;
  initialUser?: MobileNavUser | null;
};

export function MobileNav({
  initialLoggedIn = false,
  initialUser = null,
}: MobileNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [authOpen, setAuthOpen] = useState(false);

  const isLoggedIn = isPending ? initialLoggedIn : Boolean(session?.user);
  const user = isPending ? initialUser : (session?.user ?? null);
  const initials =
    user?.name?.charAt(0)?.toUpperCase() ||
    user?.email?.charAt(0)?.toUpperCase() ||
    "?";

  const handleAuthItem = (href: string) => {
    if (isLoggedIn) {
      router.push(href);
      return;
    }

    setAuthOpen(true);
  };

  return (
    <>
      <nav className={styles.nav} aria-label="Мобильное меню">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.isActive(pathname);
          const label =
            item.id === "profile" && !isLoggedIn ? "Вход" : item.label;
          const showAvatar = item.id === "profile" && isLoggedIn;

          if (item.requiresAuth) {
            return (
              <button
                key={item.id}
                type="button"
                className={styles.item}
                data-active={active || undefined}
                disabled={isPending}
                onClick={() => handleAuthItem(item.href)}
              >
                {showAvatar ? (
                  <Avatar className={styles.avatar}>
                    <AvatarImage
                      src={user?.image || ""}
                      alt={user?.name || user?.email || "Профиль"}
                    />
                    <AvatarFallback className={styles.avatarFallback}>
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                ) : (
                  <Icon className={styles.icon} aria-hidden />
                )}
                <span className={styles.label}>{label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href}
              className={styles.item}
              data-active={active || undefined}
            >
              <Icon className={styles.icon} aria-hidden />
              <span className={styles.label}>{label}</span>
            </Link>
          );
        })}
      </nav>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
