import type { ReactNode } from "react";
import { Suspense } from "react";

import { AppHeader } from "@/widgets/app-header";
import { CardsSearch } from "@/widgets/cards-search";
import { CategoriesMenu } from "@/widgets/categories-menu";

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
          <div className={styles.searchRow}>
            <div className={styles.categoriesDesktop}>
              <CategoriesMenu />
            </div>
            <Suspense fallback={null}>
              <CardsSearch />
            </Suspense>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
