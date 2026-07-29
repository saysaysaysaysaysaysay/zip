"use client";

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { RotateCwIcon, XIcon } from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { type Control, Controller } from "react-hook-form";
import { useDropzone } from "react-dropzone";

import { cn } from "@/lib/utils";

import type { AddListingValues } from "../../model/add-listing-schema";
import {
  appendUniquePhotos,
  getPhotoFingerprint,
  hashPhoto,
  MAX_PHOTOS,
} from "../../model/photo-utils";
import styles from "./photo-attachments-field.module.scss";

const ACCEPTED_IMAGE_TYPES = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
} as const;

type PhotoAttachmentsFieldProps = {
  control: Control<AddListingValues>;
  hasError?: boolean;
  rotationsRef?: MutableRefObject<number[]>;
};

export function PhotoAttachmentsField({
  control,
  hasError,
  rotationsRef,
}: PhotoAttachmentsFieldProps) {
  return (
    <Controller
      name="photos"
      control={control}
      render={({ field }) => (
        <PhotoAttachmentsInput
          photos={field.value}
          hasError={hasError}
          rotationsRef={rotationsRef}
          onChange={field.onChange}
          onBlur={field.onBlur}
        />
      )}
    />
  );
}

type PhotoAttachmentsInputProps = {
  photos: File[];
  hasError?: boolean;
  rotationsRef?: MutableRefObject<number[]>;
  onChange: (photos: File[]) => void;
  onBlur: () => void;
};

type SortablePhotoItemProps = {
  id: string;
  photo: File;
  previewUrl: string;
  rotation: number;
  isMain?: boolean;
  onRotate: () => void;
  onRemove: () => void;
};

function SortablePhotoItem({
  id,
  photo,
  previewUrl,
  rotation,
  isMain,
  onRotate,
  onRemove,
}: SortablePhotoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        styles.fileItem,
        isMain && styles.fileItemMain,
        isDragging && styles.fileItemDragging,
      )}
      {...attributes}
      {...listeners}
    >
      <img
        src={previewUrl}
        alt={photo.name}
        className={styles.preview}
        style={{ transform: `rotate(${rotation}deg)` }}
        draggable={false}
      />
      <button
        type="button"
        className={cn(styles.cardAction, styles.cardActionLeft)}
        aria-label={`Повернуть ${photo.name} по часовой стрелке`}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={onRotate}
      >
        <RotateCwIcon size={14} />
      </button>
      <button
        type="button"
        className={cn(styles.cardAction, styles.cardActionRight)}
        aria-label={`Удалить ${photo.name}`}
        onPointerDown={(event) => event.stopPropagation()}
        onClick={onRemove}
      >
        <XIcon size={14} />
      </button>
      {isMain ? (
        <span className={styles.mainBadge}>Основное фото</span>
      ) : null}
    </li>
  );
}

function PhotoAttachmentsInput({
  photos,
  hasError,
  rotationsRef,
  onChange,
  onBlur,
}: PhotoAttachmentsInputProps) {
  const [duplicateError, setDuplicateError] = useState<string | null>(null);
  const [rotations, setRotations] = useState<number[]>([]);
  const hashCache = useRef(new Map<string, string>());

  const photoIds = useMemo(
    () => photos.map((photo) => getPhotoFingerprint(photo)),
    [photos],
  );

  const previewUrls = useMemo(
    () => photos.map((photo) => URL.createObjectURL(photo)),
    [photos],
  );

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  useEffect(() => {
    setRotations((previousRotations) => {
      if (previousRotations.length === photos.length) {
        return previousRotations;
      }

      if (previousRotations.length < photos.length) {
        return [
          ...previousRotations,
          ...Array(photos.length - previousRotations.length).fill(0),
        ];
      }

      return previousRotations.slice(0, photos.length);
    });
  }, [photos.length]);

  useEffect(() => {
    if (rotationsRef) {
      rotationsRef.current = rotations;
    }
  }, [rotations, rotationsRef]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor),
  );

  const getCachedHash = useCallback(async (file: File) => {
    const fingerprint = getPhotoFingerprint(file);
    const cached = hashCache.current.get(fingerprint);

    if (cached) {
      return cached;
    }

    const hash = await hashPhoto(file);
    hashCache.current.set(fingerprint, hash);

    return hash;
  }, []);

  const remainingSlots = MAX_PHOTOS - photos.length;
  const isFull = remainingSlots <= 0;

  const handleDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) {
        return;
      }

      setDuplicateError(null);

      const { photos: nextPhotos, duplicatesCount } = await appendUniquePhotos(
        photos,
        acceptedFiles,
        MAX_PHOTOS,
        getCachedHash,
      );

      if (duplicatesCount > 0) {
        setDuplicateError(
          duplicatesCount === 1
            ? "Это фото уже добавлено"
            : "Некоторые фото уже добавлены",
        );
      }

      onChange(nextPhotos);
      onBlur();
    },
    [photos, onChange, onBlur, getCachedHash],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: ACCEPTED_IMAGE_TYPES,
    disabled: isFull,
    maxFiles: remainingSlots,
    multiple: true,
    onDrop: handleDrop,
  });

  const handleRemovePhoto = (index: number) => {
    setDuplicateError(null);
    setRotations((previousRotations) =>
      previousRotations.filter((_, photoIndex) => photoIndex !== index),
    );
    onChange(photos.filter((_, photoIndex) => photoIndex !== index));
    onBlur();
  };

  const handleRotatePhoto = (index: number) => {
    setRotations((previousRotations) =>
      previousRotations.map((degrees, photoIndex) =>
        photoIndex === index ? degrees + 90 : degrees,
      ),
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = photoIds.indexOf(String(active.id));
    const newIndex = photoIds.indexOf(String(over.id));

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    setRotations((previousRotations) =>
      arrayMove(previousRotations, oldIndex, newIndex),
    );
    onChange(arrayMove(photos, oldIndex, newIndex));
    onBlur();
  };

  const showDropzoneError = hasError || !!duplicateError;

  return (
    <div className={styles.root}>
      {!isFull ? (
        <div
          {...getRootProps({
            className: cn(
              styles.dropzone,
              isDragActive && styles.dropzoneActive,
              showDropzoneError && styles.dropzoneError,
            ),
          })}
        >
          <input
            {...getInputProps({
              id: "listing-photos",
              "aria-invalid": showDropzoneError,
              className: styles.hiddenInput,
            })}
          />
          <p className={styles.dropzoneText}>
            {isDragActive
              ? "Отпустите файлы здесь"
              : "Перетащите фото сюда или нажмите для выбора · JPG, PNG, WEBP"}
          </p>
        </div>
      ) : null}

      {duplicateError ? (
        <p className={styles.duplicateError}>{duplicateError}</p>
      ) : null}

      {photos.length > 0 ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={photoIds} strategy={rectSortingStrategy}>
            <ul className={styles.fileList}>
              {photos.map((photo, index) => (
                <SortablePhotoItem
                  key={photoIds[index]}
                  id={photoIds[index]}
                  photo={photo}
                  previewUrl={previewUrls[index]}
                  rotation={rotations[index] ?? 0}
                  isMain={index === 0}
                  onRotate={() => handleRotatePhoto(index)}
                  onRemove={() => handleRemovePhoto(index)}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      ) : null}
    </div>
  );
}
