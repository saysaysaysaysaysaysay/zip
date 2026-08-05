import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCategoryBySlug,
  getParentCategory,
} from "@/entities/category";
import { AppBreadcrumbs } from "@/shared/ui/breadcrumbs";

import styles from "./page.module.scss";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const parent = getParentCategory(categorySlug);
  const subcategories = parent ? null : (category.subcategories ?? []);

  const breadcrumbItems = parent
    ? [
        { label: parent.title, href: `/${parent.slug}` },
        { label: category.title },
      ]
    : [{ label: category.title }];

  return (
    <main className={styles.main}>
      <AppBreadcrumbs
        className={styles.breadcrumb}
        items={breadcrumbItems}
      />

      <h1 className={styles.title}>{category.title}</h1>

      {subcategories && subcategories.length > 0 ? (
        <ul className={styles.subGrid}>
          {subcategories.map((sub) => (
            <li key={sub.id}>
              <Link href={`/${sub.slug}`} className={styles.subTile}>
                {sub.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.hint}>
          Будьте первым, кто добавит объявление в эту категорию!
        </p>
      )}
    </main>
  );
}
