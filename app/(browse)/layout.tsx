import type { ReactNode } from "react";

import { AppHeader } from "@/widgets/app-header";
import { CardsSearch } from "@/widgets/cards-search";

import styles from "./layout.module.scss";

type BrowseLayoutProps = {
  children: ReactNode;
};

export default function BrowseLayout({ children }: BrowseLayoutProps) {
  return (
    <div className={styles.page}>
      <div className={styles.stickyTop}>
        <AppHeader />
        <div className={styles.search}>
          <CardsSearch />
        </div>
      </div>
      {children}
    </div>
  );
}
