import Link from "next/link";
import { headers } from "next/headers";

import { AddListingButton } from "@/features/add-listing";
import { ThemeToggle } from "@/features/toggle-theme";
import { auth } from "@/lib/auth";

import { AppHeaderAuth } from "./app-header-auth";
import { HeaderFavorites } from "./header-favorites";
import { MyListingsButton } from "./my-listings-button";
import styles from "./app-header.module.scss";

export async function AppHeader() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <header className={styles.header}>
      <Link href="/">
        <span className={styles.logo}>Пром-склад.рф</span>
      </Link>
      <div className={styles.controls}>
        <AddListingButton />
        <MyListingsButton />
        <HeaderFavorites />
        <ThemeToggle />
        <AppHeaderAuth user={session?.user ?? null} />
      </div>
    </header>
  );
}
