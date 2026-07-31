"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

export function HeaderFavorites() {
  const pathname = usePathname();
  const isActive = pathname.startsWith(PROFILE_ROUTES.favorites);

  return (
    <Button
      variant="outline"
      size="icon"
      nativeButton={false}
      render={<Link href={PROFILE_ROUTES.favorites} />}
      aria-label="Избранное"
      aria-current={isActive ? "page" : undefined}
    >
      <Heart fill={isActive ? "currentColor" : "none"} />
    </Button>
  );
}
