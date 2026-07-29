"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

import { AuthDialog } from "../auth-dialog/auth-dialog";
import styles from "./header-auth.module.scss";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function HeaderAuth() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.refresh();
        },
      },
    });
  };

  if (isPending) {
    return <span className={styles.muted}>...</span>;
  }

  if (!session?.user) {
    return <AuthDialog />;
  }

  return (
    <div className={styles.actions}>
      <Button variant="outline" onClick={handleSignOut}>
        Выйти
      </Button>
      <Avatar>
        <AvatarImage src={session.user.image || ""} />
        <AvatarFallback>{session.user.name?.charAt(0) || session.user.email?.charAt(0)}</AvatarFallback>
      </Avatar>
    </div>
  );
}
