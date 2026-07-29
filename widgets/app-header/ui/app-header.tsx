import { AddListingButton } from "@/features/add-listing";
import { HeaderAuth } from "@/features/auth";
import { ThemeToggle } from "@/features/toggle-theme";

import styles from "./app-header.module.scss";

export function AppHeader() {
  return (
    <header className={styles.header}>
      <span className={styles.logo}>Пром-склад.рф</span>
      <div className={styles.controls}>
        <AddListingButton />
        <HeaderAuth />
        <ThemeToggle />
      </div>
    </header>
  );
}
