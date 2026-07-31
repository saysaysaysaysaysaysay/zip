"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PROFILE_ROUTES } from "@/shared/config/profile-routes";

export function MyListingsButton() {
  const pathname = usePathname();
  const isActive = pathname === PROFILE_ROUTES.listings;

  return (
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href={PROFILE_ROUTES.listings} />}
      aria-label="Мои объявления"
      aria-current={isActive ? "page" : undefined}
    >
      <Package />
      Мои объявления
    </Button>
  );
}
