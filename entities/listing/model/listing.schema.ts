import * as z from "zod";

export const listingSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  createdAt: z.string(),
  authorName: z.string(),
  photoUrls: z.array(z.string()).default([]),
});

export const listingsSchema = z.array(listingSchema);

export const createListingPayloadSchema = z.object({
  title: z.string(),
  description: z.string(),
  authorName: z.string(),
});

export type Listing = z.infer<typeof listingSchema>;
export type CreateListingPayload = z.infer<typeof createListingPayloadSchema>;
