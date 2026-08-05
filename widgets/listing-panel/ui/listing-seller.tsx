"use client";

import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserRating, useUserRating } from "@/entities/user-rating";
import { RateUserForm } from "@/features/rate-user";
import { authClient } from "@/lib/auth-client";
import {
  getUserProfilePath,
  PROFILE_ROUTES,
} from "@/shared/config/profile-routes";

import styles from "./listing-seller.module.scss";

type ListingSellerProps = {
  userId: string;
  name: string;
  image?: string | null;
};

export function ListingSeller({ userId, name, image }: ListingSellerProps) {
  const { data: session } = authClient.useSession();
  const { data: rating } = useUserRating(userId);
  const displayName = name.trim() || "Пользователь";
  const initials = displayName.charAt(0).toUpperCase();
  const profileHref =
    session?.user?.id === userId
      ? PROFILE_ROUTES.listings
      : getUserProfilePath(userId);

  return (
    <aside className={styles.seller}>
      <div className={styles.info}>
        <Link href={profileHref} className={styles.nameLink}>
          <p className={styles.name}>{displayName}</p>
        </Link>
        <UserRating
          userId={userId}
          average={rating?.average ?? 0}
          count={rating?.count ?? 0}
        />
        <RateUserForm targetUserId={userId} />
      </div>

      <Link
        href={profileHref}
        className={styles.avatarLink}
        aria-label={`Профиль ${displayName}`}
      >
        <Avatar size="lg" className={styles.avatar}>
          <AvatarImage src={image || ""} alt={displayName} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      </Link>
    </aside>
  );
}
