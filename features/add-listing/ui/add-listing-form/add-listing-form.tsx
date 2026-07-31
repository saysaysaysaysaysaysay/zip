"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FieldErrorSlot, formFieldStyles } from "@/shared/ui/form-field";

import {
  addListingSchema,
  type AddListingValues,
} from "../../model/add-listing-schema";
import { applyPhotoRotations } from "../../model/photo-utils";
import { PhotoAttachmentsField } from "../photo-attachments-field/photo-attachments-field";
import styles from "./add-listing-form.module.scss";

type AddListingFormProps = {
  onSubmit: (values: AddListingValues) => Promise<void>;
  submitError?: string | null;
  onPhotosAdded?: () => void;
};

export function AddListingForm({
  onSubmit,
  submitError,
  onPhotosAdded,
}: AddListingFormProps) {
  const photoRotationsRef = useRef<number[]>([]);
  const previousPhotosCountRef = useRef(0);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddListingValues>({
    resolver: zodResolver(addListingSchema) as Resolver<AddListingValues>,
    defaultValues: {
      title: "",
      description: "",
      price: undefined,
      photos: [],
    },
  });

  const photos = useWatch({ control, name: "photos" });

  useEffect(() => {
    const photosCount = photos?.length ?? 0;

    if (photosCount > previousPhotosCountRef.current) {
      onPhotosAdded?.();
    }

    previousPhotosCountRef.current = photosCount;
  }, [photos, onPhotosAdded]);

  const handleFormSubmit = async (values: AddListingValues) => {
    const nextPhotos = await applyPhotoRotations(
      values.photos,
      photoRotationsRef.current,
    );

    await onSubmit({ ...values, photos: nextPhotos });
    photoRotationsRef.current = [];
    previousPhotosCountRef.current = 0;
    reset();
  };

  return (
    <form
      noValidate
      className={formFieldStyles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <FieldGroup className={formFieldStyles.fields}>
        <Field data-invalid={!!errors.title}>
          <FieldLabel htmlFor="listing-title">Название</FieldLabel>
          <Input
            id="listing-title"
            placeholder="Название товара"
            autoComplete="off"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
          <FieldErrorSlot message={errors.title?.message} />
        </Field>

        <Field data-invalid={!!errors.price}>
          <FieldLabel htmlFor="listing-price">Цена, ₽</FieldLabel>
          <Input
            id="listing-price"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            placeholder="0"
            autoComplete="off"
            aria-invalid={!!errors.price}
            {...register("price")}
          />
          <FieldErrorSlot message={errors.price?.message} />
        </Field>

        <Field data-invalid={!!errors.description}>
          <FieldLabel htmlFor="listing-description">Описание</FieldLabel>
          <Textarea
            id="listing-description"
            placeholder="Описание товара"
            aria-invalid={!!errors.description}
            className={styles.textarea}
            {...register("description")}
          />
          <FieldErrorSlot message={errors.description?.message} />
        </Field>

        <Field data-invalid={!!errors.photos}>
          <FieldLabel htmlFor="listing-photos">Фотографии</FieldLabel>
          <PhotoAttachmentsField
            control={control}
            hasError={!!errors.photos}
            rotationsRef={photoRotationsRef}
          />
          <FieldErrorSlot message={errors.photos?.message} />
        </Field>
      </FieldGroup>

      {submitError ? (
        <p className={formFieldStyles.formError}>{submitError}</p>
      ) : null}

      <Button
        type="submit"
        disabled={isSubmitting}
        className={formFieldStyles.submit}
      >
        Добавить объявление
      </Button>
    </form>
  );
}
