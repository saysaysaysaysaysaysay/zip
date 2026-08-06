"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, Package, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";
import { authClient } from "@/lib/auth-client";

import styles from "./user-menu.module.scss";

type UserMenuProps = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export function UserMenu({ name, email, image }: UserMenuProps) {
  const router = useRouter();
  const initials =
    name?.charAt(0)?.toUpperCase() || email?.charAt(0)?.toUpperCase() || "?";

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.refresh();
        },
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={styles.trigger} nativeButton>
        <Avatar className={styles.avatar}>
          <AvatarImage src={image || ""} alt={name || email || "Профиль"} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className={styles.content}>
        <DropdownMenuGroup>
          <Link href={PROFILE_ROUTES.account}>
            <DropdownMenuLabel className={styles.label}>
              <span className={styles.labelName}>{name || "Пользователь"}</span>
              {email ? <span className={styles.labelEmail}>{email}</span> : null}
            </DropdownMenuLabel>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            className={styles.item}
            render={<Link href={PROFILE_ROUTES.account} />}
          >
            <UserRound />
            Профиль
          </DropdownMenuItem>
          <DropdownMenuItem
            className={styles.item}
            render={<Link href={PROFILE_ROUTES.listings} />}
          >
            <Package />
            Мои объявления
          </DropdownMenuItem>
          <DropdownMenuItem
            className={styles.item}
            render={<Link href={PROFILE_ROUTES.favorites} />}
          >
            <Heart />
            Избранное
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            variant="destructive"
            className={styles.item}
            onClick={handleSignOut}
          >
            <LogOut />
            Выйти
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
