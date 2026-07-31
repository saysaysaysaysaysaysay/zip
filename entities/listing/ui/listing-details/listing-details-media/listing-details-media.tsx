"use client";

import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { getListingPhotoUrl } from "../../../lib/get-listing-photo-url";

import styles from "./listing-details-media.module.scss";

type ListingDetailsMediaProps = {
  photoUrls: string[];
  title: string;
};

export function ListingDetailsMedia({
  photoUrls,
  title,
}: ListingDetailsMediaProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const photos = photoUrls.map((url) => getListingPhotoUrl(url));

  useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setActiveIndex(api.selectedScrollSnap());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  if (photos.length === 0) {
    return <div className={styles.placeholder}>Нет фото</div>;
  }

  return (
    <div className={styles.media}>
      <Carousel className={styles.carousel} setApi={setApi} opts={{ duration: 0 }}>
        <CarouselContent className={styles.carouselContent}>
          {photos.map((photoUrl) => (
            <CarouselItem key={photoUrl} className={styles.carouselItem}>
              <img
                src={photoUrl}
                alt={title}
                className={styles.image}
                draggable={false}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {photos.length > 1 ? (
          <>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navPrev}`}
              disabled={!canScrollPrev}
              onClick={() => api?.scrollPrev(true)}
              aria-label="Предыдущее фото"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navNext}`}
              disabled={!canScrollNext}
              onClick={() => api?.scrollNext(true)}
              aria-label="Следующее фото"
            >
              <ChevronRightIcon />
            </button>
          </>
        ) : null}
      </Carousel>

      {photos.length > 1 ? (
        <div className={styles.thumbs}>
          {photos.map((photoUrl, index) => (
            <button
              key={photoUrl}
              type="button"
              className={`${styles.thumbButton} ${index === activeIndex ? styles.thumbButtonActive : ""}`}
              onClick={() => api?.scrollTo(index, true)}
              aria-label={`Фото ${index + 1}`}
            >
              <img
                src={photoUrl}
                alt=""
                className={styles.thumbImage}
                draggable={false}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
