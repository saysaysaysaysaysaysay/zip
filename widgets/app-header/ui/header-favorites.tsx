"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

export function HeaderFavorites() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [authOpen, setAuthOpen] = useState(false);
  const isActive = pathname.startsWith(PROFILE_ROUTES.favorites);

  const handleClick = () => {
    if (session?.user) {
      router.push(PROFILE_ROUTES.favorites);
      return;
    }

    setAuthOpen(true);
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={isPending}
        onClick={handleClick}
        aria-label="Избранное"
        aria-current={isActive ? "page" : undefined}
      >
        <Heart fill={isActive ? "currentColor" : "none"} />
      </Button>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
