"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, LayoutGrid } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  LISTING_CATEGORIES,
  type ListingCategory,
} from "@/entities/category";

import styles from "./categories-menu.module.scss";

export function CategoriesMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<ListingCategory | null>(
    LISTING_CATEGORIES[0] ?? null,
  );

  const subcategories = active?.subcategories ?? [];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            className={styles.trigger}
          />
        }
      >
        <LayoutGrid className={styles.triggerIcon} aria-hidden />
        Все категории
      </DialogTrigger>

      <DialogContent className={styles.content} showCloseButton={false}>
        <DialogTitle className="sr-only">Все категории</DialogTitle>

        <div className={styles.panel}>          <ul className={styles.list} role="list">
            {LISTING_CATEGORIES.map((category) => (
              <li key={category.id} className={styles.item}>
                <Link
                  href={`/${category.slug}`}
                  className={styles.row}
                  data-active={active?.id === category.id}
                  onMouseEnter={() => setActive(category)}
                  onFocus={() => setActive(category)}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.rowTitle}>{category.title}</span>
                  <ChevronRight className={styles.chevron} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>

          <aside className={styles.subpanel} aria-live="polite">
            {active ? (
              <>
                <h3 className={styles.subpanelTitle}>{active.title}</h3>
                {subcategories.length > 0 ? (
                  <ul className={styles.subList}>
                    {subcategories.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          href={`/${sub.slug}`}
                          className={styles.subLink}
                          onClick={() => setOpen(false)}
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.subEmpty}>
                    Подкатегории появятся позже. Пока можно открыть раздел целиком.
                  </p>
                )}
              </>
            ) : null}
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}
