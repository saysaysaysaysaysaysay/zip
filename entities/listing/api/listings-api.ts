import { apiClient, ApiError } from "@/shared/api";

import {
  createListingPayloadSchema,
  listingSchema,
  listingsPageSchema,
  listingViewsBatchResultSchema,
  type CreateListingPayload,
  type Listing,
  type ListingViewsBatchResult,
  type ListingsPage,
} from "../model/listing.schema";
import type { ListingsQuery } from "./listings.keys";

export type { ListingViewsBatchResult };

export async function getListings(
  query: ListingsQuery = {},
): Promise<ListingsPage> {
  const params: Record<string, string | boolean | number> = {};

  if (query.mine) {
    params.mine = true;
  }

  if (query.authorUserId) {
    params.authorUserId = query.authorUserId;
  }

  if (query.categorySlug) {
    params.categorySlug = query.categorySlug;
  }

  if (query.subcategorySlug) {
    params.subcategorySlug = query.subcategorySlug;
  }

  if (query.ids && query.ids.length > 0) {
    params.ids = query.ids.join(",");
  }

  if (query.q) {
    params.q = query.q;
  }

  if (query.cursor) {
    params.cursor = query.cursor;
  }

  if (query.limit) {
    params.limit = query.limit;
  }

  const { data } = await apiClient.get<unknown>("listings", { params });

  return listingsPageSchema.parse(data);
}

export async function getListingById(id: string): Promise<Listing | null> {
  try {
    const { data } = await apiClient.get<unknown>(`listings/${id}`);

    return listingSchema.parse(data);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}

export async function recordListingViews(
  ids: string[],
): Promise<ListingViewsBatchResult> {
  const { data } = await apiClient.post<unknown>("listings/views", { ids });

  return listingViewsBatchResultSchema.parse(data);
}

export async function createListing(
  payload: CreateListingPayload,
): Promise<Listing> {
  const body = createListingPayloadSchema.parse(payload);
  const { data } = await apiClient.post<unknown>("listings", body);

  return listingSchema.parse(data);
}

export async function uploadListingPhoto(
  listingId: string,
  photo: File,
): Promise<void> {
  const formData = new FormData();
  formData.append("file", photo);

  await apiClient.post(`listings/${listingId}/photos`, formData, {
    params: { applyWatermark: true },
  });
}

export async function createListingWithPhotos(
  payload: CreateListingPayload & {
    photos: File[];
  },
): Promise<Listing> {
  const listing = await createListing({
    title: payload.title,
    description: payload.description,
    price: payload.price,
    categorySlug: payload.categorySlug,
    subcategorySlug: payload.subcategorySlug,
  });

  await Promise.all(
    payload.photos.map((photo) => uploadListingPhoto(listing.id, photo)),
  );

  return (await getListingById(listing.id)) ?? listing;
}
