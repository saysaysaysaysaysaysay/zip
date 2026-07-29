import Link from "next/link";
import { notFound } from "next/navigation";

import { getListingById, getListingPhotoUrl } from "@/entities/listing";
import { AppHeader } from "@/widgets/app-header";

import styles from "./page.module.scss";

type ListingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ListingPage({ params }: ListingPageProps) {
  const { id } = await params;
  const listing = await getListingById(id);

  if (!listing) {
    notFound();
  }

  const title = listing.title.trim() || "Без названия";

  return (
    <div className={styles.page}>
      <AppHeader />
      <main className={styles.main}>
        <Link href="/" className={styles.backLink}>
          ← Назад к объявлениям
        </Link>

        <article className={styles.article}>
          {listing.photoUrls.length > 0 ? (
            <div className={styles.gallery}>
              {listing.photoUrls.map((photoUrl) => (
                <img
                  key={photoUrl}
                  src={getListingPhotoUrl(photoUrl)}
                  alt={title}
                  className={styles.galleryImage}
                />
              ))}
            </div>
          ) : (
            <div className={styles.placeholder}>Нет фото</div>
          )}

          <div className={styles.content}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.author}>{listing.authorName}</p>
            <p className={styles.description}>{listing.description}</p>
          </div>
        </article>
      </main>
    </div>
  );
}
