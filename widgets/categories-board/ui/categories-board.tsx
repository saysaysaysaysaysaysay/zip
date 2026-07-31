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

export function CategoriesBoard() {
  return (
    <section className={styles.board} aria-label="Категории">
      <ul className={styles.grid}>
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
