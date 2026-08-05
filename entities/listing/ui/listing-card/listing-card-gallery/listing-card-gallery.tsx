"use client";

import { useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { getListingPhotoUrl } from "../../../lib/get-listing-photo-url";

import styles from "./listing-card-gallery.module.scss";

const MAX_PREVIEW_PHOTOS = 5;
const ZONE_WIDTH = 1 / MAX_PREVIEW_PHOTOS;

type ListingCardGalleryProps = {
  photoUrls: string[];
  title: string;
};

function getPhotoIndex(relativeX: number, photoCount: number) {
  if (photoCount <= 1) {
    return 0;
  }

  const zoneIndex = Math.min(
    Math.floor(relativeX / ZONE_WIDTH),
    MAX_PREVIEW_PHOTOS - 1,
  );

  return Math.min(zoneIndex, photoCount - 1);
}

export function ListingCardGallery({
  photoUrls,
  title,
}: ListingCardGalleryProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const photos = photoUrls
    .slice(0, MAX_PREVIEW_PHOTOS)
    .map((url) => getListingPhotoUrl(url));
  const remainingPhotosCount = Math.max(photoUrls.length - MAX_PREVIEW_PHOTOS, 0);
  const showRemainingPhotos =
    remainingPhotosCount > 0 && activeIndex === MAX_PREVIEW_PHOTOS - 1;

  const updateActiveIndex = (clientX: number) => {
    const media = mediaRef.current;

    if (!media || photos.length <= 1) {
      return;
    }

    const rect = media.getBoundingClientRect();
    const relativeX = Math.min(
      Math.max((clientX - rect.left) / rect.width, 0),
      0.999,
    );

    setActiveIndex(getPhotoIndex(relativeX, photos.length));
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    updateActiveIndex(event.clientX);
  };

  const handleMouseLeave = () => {
    setActiveIndex(0);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];

    if (touch) {
      updateActiveIndex(touch.clientX);
    }
  };

  if (photos.length === 0) {
    return <div className={styles.placeholder}>Нет фото</div>;
  }

  return (
    <div
      ref={mediaRef}
      className={styles.gallery}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseLeave}
    >
      {photos.map((photoUrl, index) => (
        <img
          key={photoUrl}
          src={photoUrl}
          alt={title}
          className={cn(
            styles.image,
            index === activeIndex && styles.imageActive,
          )}
          draggable={false}
        />
      ))}

      {showRemainingPhotos ? (
        <div className={styles.remainingBadge}>
          Ещё {remainingPhotosCount} фото
        </div>
      ) : null}

      {photos.length > 1 ? (
        <div className={styles.dots} aria-hidden="true">
          {photos.map((photoUrl, index) => (
            <span
              key={photoUrl}
              className={cn(styles.dot, index === activeIndex && styles.dotActive)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
