import Link from "next/link";
import { notFound } from "next/navigation";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import {
  getCategoryBySlug,
  getParentCategory,
  type ListingCategory,
} from "@/entities/category";
import { getListings, listingKeys } from "@/entities/listing";
import { getQueryClient } from "@/shared/lib/get-query-client";
import { AppBreadcrumbs } from "@/shared/ui/breadcrumbs";
import { CardsBoard } from "@/widgets/cards-board";

import styles from "./page.module.scss";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
};

function splitIntoRows(
  items: ListingCategory[],
  rowCount: number,
): ListingCategory[][] {
  const perRow = Math.ceil(items.length / rowCount);
  return Array.from({ length: rowCount }, (_, rowIndex) =>
    items.slice(rowIndex * perRow, rowIndex * perRow + perRow),
  ).filter((row) => row.length > 0);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const parent = getParentCategory(categorySlug);
  const isSubcategory = Boolean(parent);
  const subcategories = parent ? null : (category.subcategories ?? []);
  const mobileRows = subcategories
    ? splitIntoRows(subcategories, 2)
    : [];

  const breadcrumbItems = parent
    ? [
        { label: parent.title, href: `/${parent.slug}` },
        { label: category.title },
      ]
    : [{ label: category.title }];

  const listingsQuery = isSubcategory
    ? { subcategorySlug: categorySlug }
    : { categorySlug };

  const queryClient = getQueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: listingKeys.list(listingsQuery),
    queryFn: ({ pageParam }) =>
      getListings({ ...listingsQuery, cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className={styles.main}>
        <AppBreadcrumbs
          className={styles.breadcrumb}
          items={breadcrumbItems}
        />

        <h1 className={styles.title}>{category.title}</h1>

        {subcategories && subcategories.length > 0 ? (
          <>
            <div className={styles.mobileScroller}>
              {mobileRows.map((row, rowIndex) => (
                <ul key={rowIndex} className={styles.mobileRow}>
                  {row.map((sub) => (
                    <li key={sub.id}>
                      <Link href={`/${sub.slug}`} className={styles.subTile}>
                        {sub.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <ul className={styles.desktopGrid}>
              {subcategories.map((sub) => (
                <li key={sub.id}>
                  <Link href={`/${sub.slug}`} className={styles.subTile}>
                    {sub.title}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <div className={styles.listings}>
          <CardsBoard
            embedded
            categorySlug={isSubcategory ? undefined : categorySlug}
            subcategorySlug={isSubcategory ? categorySlug : undefined}
          />
        </div>
      </main>
    </HydrationBoundary>
  );
}
