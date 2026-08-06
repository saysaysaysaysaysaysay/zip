import * as z from "zod";

export const listingSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number().int().nonnegative().nullable(),
  categorySlug: z.string().nullable().optional().default(null),
  subcategorySlug: z.string().nullable().optional().default(null),
  createdAt: z.string(),
  viewsCount: z.number().int().nonnegative().optional().default(0),
  authorUserId: z.string(),
  authorName: z.string(),
  authorImage: z.string().nullable().optional().default(null),
  photoUrls: z.array(z.string()).default([]),
});

export const listingsSchema = z.array(listingSchema);

export const listingsPageSchema = z.object({
  items: listingsSchema,
  nextCursor: z.string().nullable(),
});

export const createListingPayloadSchema = z.object({
  title: z.string(),
  description: z.string(),
  price: z.number().int().positive(),
  categorySlug: z.string().min(1),
  subcategorySlug: z.string().min(1),
});

export const listingViewsBatchResultSchema = z.object({
  counted: z.number().int().nonnegative(),
});

export type Listing = z.infer<typeof listingSchema>;
export type ListingsPage = z.infer<typeof listingsPageSchema>;
export type ListingViewsBatchResult = z.infer<
  typeof listingViewsBatchResultSchema
>;
export type CreateListingPayload = z.infer<typeof createListingPayloadSchema>;
