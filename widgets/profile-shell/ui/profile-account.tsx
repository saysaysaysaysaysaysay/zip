"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { UserRating, useUserRating } from "@/entities/user-rating";
import { authClient } from "@/lib/auth-client";

import styles from "./profile-account.module.scss";

type ProfileAccountUser = {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

type ProfileAccountProps = {
  user: ProfileAccountUser | null;
};

export function ProfileAccount({ user }: ProfileAccountProps) {
  const router = useRouter();
  const { data: rating } = useUserRating(user?.id ?? undefined);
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

  if (!user) {
    return (
      <p className={styles.empty}>Войдите в аккаунт, чтобы видеть профиль.</p>
    );
  }

  return (
    <section className={styles.root} aria-label="Профиль">
      <Avatar className={styles.avatar}>
        <AvatarImage
          src={user.image || ""}
          alt={user.name || user.email || "Профиль"}
        />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>

      <h1 className={styles.name}>{user.name || "Пользователь"}</h1>

      {user.email ? <p className={styles.email}>{user.email}</p> : null}

      {user.id ? (
        <div className={styles.rating}>
          <UserRating
            userId={user.id}
            average={rating?.average ?? 0}
            count={rating?.count ?? 0}
          />
        </div>
      ) : null}

      <Button
        type="button"
        variant="outline"
        className={styles.signOut}
        onClick={handleSignOut}
      >
        <LogOut />
        Выйти
      </Button>
    </section>
  );
}
