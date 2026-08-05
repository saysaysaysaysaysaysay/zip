import { apiClient, ApiError } from "@/shared/api";

import {
  createListingPayloadSchema,
  listingSchema,
  listingsSchema,
  type CreateListingPayload,
  type Listing,
} from "../model/listing.schema";
import type { ListingsQuery } from "./listings.keys";

export async function getListings(
  query: ListingsQuery = {},
): Promise<Listing[]> {
  const params: Record<string, string | boolean> = {};

  if (query.mine) {
    params.mine = true;
  }

  if (query.authorUserId) {
    params.authorUserId = query.authorUserId;
  }

  const { data } = await apiClient.get<unknown>("listings", { params });

  return listingsSchema.parse(data);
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

  const listings = await getListings();

  return listings.find((item) => item.id === listing.id) ?? listing;
}
