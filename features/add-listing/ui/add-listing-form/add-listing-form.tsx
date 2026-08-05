"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef } from "react";
import {
  Controller,
  useForm,
  useWatch,
  type Resolver,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  getCategorySubcategories,
  LISTING_CATEGORIES,
} from "@/entities/category";
import { FieldErrorSlot, formFieldStyles } from "@/shared/ui/form-field";
import { PriceInput } from "@/shared/ui/price-input";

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
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<AddListingValues>({
    resolver: zodResolver(addListingSchema) as Resolver<AddListingValues>,
    defaultValues: {
      title: "",
      description: "",
      price: undefined,
      categorySlug: "",
      subcategorySlug: "",
      photos: [],
    },
  });

  const photos = useWatch({ control, name: "photos" });
  const categorySlug = useWatch({ control, name: "categorySlug" });
  const subcategories = getCategorySubcategories(categorySlug || "");

  const categoryItems = useMemo(
    () =>
      LISTING_CATEGORIES.map(({ slug, title }) => ({
        value: slug,
        label: title,
      })),
    [],
  );

  const subcategoryItems = useMemo(
    () =>
      subcategories.map(({ slug, title }) => ({
        value: slug,
        label: title,
      })),
    [subcategories],
  );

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

        <Field data-invalid={!!errors.categorySlug}>
          <FieldLabel htmlFor="listing-category">Категория</FieldLabel>
          <Controller
            control={control}
            name="categorySlug"
            render={({ field }) => (
              <Select
                items={categoryItems}
                value={field.value || null}
                onValueChange={(value) => {
                  field.onChange(value ?? "");
                  setValue("subcategorySlug", "", {
                    shouldDirty: true,
                    shouldValidate: false,
                  });
                  clearErrors("subcategorySlug");
                }}
              >
                <SelectTrigger
                  id="listing-category"
                  className={styles.selectTrigger}
                  aria-invalid={!!errors.categorySlug}
                >
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {categoryItems.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
          <FieldErrorSlot message={errors.categorySlug?.message} />
        </Field>

        <Field data-invalid={!!errors.subcategorySlug}>
          <FieldLabel htmlFor="listing-subcategory">Подкатегория</FieldLabel>
          <Controller
            control={control}
            name="subcategorySlug"
            render={({ field }) => (
              <Select
                items={subcategoryItems}
                value={field.value || null}
                onValueChange={(value) => field.onChange(value ?? "")}
                disabled={!categorySlug || subcategoryItems.length === 0}
              >
                <SelectTrigger
                  id="listing-subcategory"
                  className={styles.selectTrigger}
                  aria-invalid={!!errors.subcategorySlug}
                >
                  <SelectValue placeholder="Выберите подкатегорию" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {subcategoryItems.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
          <FieldErrorSlot message={errors.subcategorySlug?.message} />
        </Field>

        <Field data-invalid={!!errors.price}>
          <FieldLabel htmlFor="listing-price">Цена</FieldLabel>
          <Controller
            control={control}
            name="price"
            render={({ field }) => (
              <PriceInput
                id="listing-price"
                aria-invalid={!!errors.price}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
              />
            )}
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
