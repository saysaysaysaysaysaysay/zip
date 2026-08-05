import * as z from "zod";

import { isValidCategoryPair } from "@/entities/category";

import { hasUniquePhotoContent } from "./photo-utils";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const photoFileSchema = z.custom<File>(
  (value) => value instanceof File,
  "Некорректный файл",
);

export const addListingSchema = z
  .object({
    title: z.string().trim().min(1, "Введите название"),
    description: z.string().trim().min(1, "Введите описание"),
    price: z.coerce
      .number({ error: "Укажите цену" })
      .int("Цена должна быть целым числом")
      .positive("Укажите цену больше 0"),
    categorySlug: z.string().min(1, "Выберите категорию"),
    subcategorySlug: z.string().min(1, "Выберите подкатегорию"),
    photos: z
      .array(photoFileSchema)
      .min(1, "Добавьте хотя бы одно фото")
      .max(10, "Не больше 10 фото")
      .refine(
        (files) => files.every((file) => file.size <= MAX_FILE_SIZE),
        "Каждый файл не больше 5 МБ",
      )
      .refine(
        (files) =>
          files.every((file) => ACCEPTED_IMAGE_TYPES.includes(file.type)),
        "Только JPG, PNG или WEBP",
      )
      .refine(
        async (files) => hasUniquePhotoContent(files),
        "Нельзя добавить одно и то же фото дважды",
      ),
  })
  .superRefine((values, context) => {
    if (
      values.categorySlug &&
      values.subcategorySlug &&
      !isValidCategoryPair(values.categorySlug, values.subcategorySlug)
    ) {
      context.addIssue({
        code: "custom",
        path: ["subcategorySlug"],
        message: "Выберите подкатегорию из списка",
      });
    }
  });

export type AddListingValues = z.infer<typeof addListingSchema>;
