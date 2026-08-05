"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AuthDialog } from "@/features/auth";
import { authClient } from "@/lib/auth-client";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

export function MyListingsButton() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [authOpen, setAuthOpen] = useState(false);
  const isActive = pathname === PROFILE_ROUTES.listings;

  const handleClick = () => {
    if (session?.user) {
      router.push(PROFILE_ROUTES.listings);
      return;
    }

    setAuthOpen(true);
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        disabled={isPending}
        onClick={handleClick}
        aria-label="Мои объявления"
        aria-current={isActive ? "page" : undefined}
      >
        <Package />
        Мои объявления
      </Button>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
