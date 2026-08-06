import Link from "next/link";
import {
  Car,
  Cog,
  Factory,
  Layers,
  type LucideIcon,
  Wrench,
  Zap,
} from "lucide-react";

import { LISTING_CATEGORIES } from "@/entities/category";

import styles from "./categories-board.module.scss";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "zapchasti-dlya-transporta": Car,
  "promyshlennoe-oborudovanie": Factory,
  elektrooborudovanie: Zap,
  "stanki-i-komplektuyushchie-dlya-stankov": Cog,
  metalloprokat: Layers,
  "instrument-i-prisposobleniya": Wrench,
};

function splitIntoRows<T>(items: T[], rowCount: number): T[][] {
  const perRow = Math.ceil(items.length / rowCount);
  return Array.from({ length: rowCount }, (_, rowIndex) =>
    items.slice(rowIndex * perRow, rowIndex * perRow + perRow),
  ).filter((row) => row.length > 0);
}

export function CategoriesBoard() {
  const mobileRows = splitIntoRows(LISTING_CATEGORIES, 2);

  return (
    <section className={styles.board} aria-label="Категории">
      <div className={styles.mobileScroller}>
        {mobileRows.map((row, rowIndex) => (
          <ul key={rowIndex} className={styles.mobileRow}>
            {row.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Cog;

              return (
                <li key={category.id} className={styles.item}>
                  <Link href={`/${category.slug}`} className={styles.tile}>
                    <span className={styles.iconWrap} aria-hidden>
                      <Icon className={styles.icon} />
                    </span>
                    <span className={styles.title}>{category.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </div>

      <ul className={styles.desktopGrid}>
        {LISTING_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Cog;

          return (
            <li key={category.id} className={styles.item}>
              <Link href={`/${category.slug}`} className={styles.tile}>
                <span className={styles.iconWrap} aria-hidden>
                  <Icon className={styles.icon} />
                </span>
                <span className={styles.title}>{category.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
