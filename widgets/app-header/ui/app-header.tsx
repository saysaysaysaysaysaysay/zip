import Link from "next/link";
import { headers } from "next/headers";

import { AddListingButton } from "@/features/add-listing";
import { HeaderFavorites } from "@/features/toggle-favorite";
import { ThemeToggle } from "@/features/toggle-theme";
import { auth } from "@/lib/auth";

import { AppHeaderAuth } from "./app-header-auth";
import styles from "./app-header.module.scss";
import { MyListingsButton } from "@/features/my-listing";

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
