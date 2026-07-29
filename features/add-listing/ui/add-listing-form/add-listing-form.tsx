"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm } from "react-hook-form";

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
};

export function AddListingForm({
  onSubmit,
  submitError,
}: AddListingFormProps) {
  const photoRotationsRef = useRef<number[]>([]);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddListingValues>({
    resolver: zodResolver(addListingSchema),
    defaultValues: {
      title: "",
      description: "",
      photos: [],
    },
  });

  const handleFormSubmit = async (values: AddListingValues) => {
    const photos = await applyPhotoRotations(
      values.photos,
      photoRotationsRef.current,
    );

    await onSubmit({ ...values, photos });
    photoRotationsRef.current = [];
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
