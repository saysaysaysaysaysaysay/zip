import * as z from "zod";

export const listingSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number().int().nonnegative().nullable(),
  createdAt: z.string(),
  authorUserId: z.string(),
  authorName: z.string(),
  photoUrls: z.array(z.string()).default([]),
});

export const listingsSchema = z.array(listingSchema);

export const createListingPayloadSchema = z.object({
  title: z.string(),
  description: z.string(),
  price: z.number().int().positive(),
});

export type Listing = z.infer<typeof listingSchema>;
export type CreateListingPayload = z.infer<typeof createListingPayloadSchema>;
