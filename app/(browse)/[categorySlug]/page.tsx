import { notFound } from "next/navigation";

import { getCategoryBySlug } from "@/entities/category";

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

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>{category.title}</h1>
      <p className={styles.hint}>Подкатегории появятся здесь позже.</p>
    </main>
  );
}
