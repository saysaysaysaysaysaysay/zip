import { apiClient } from "@/shared/api";

import {
  createListingPayloadSchema,
  listingSchema,
  listingsSchema,
  type CreateListingPayload,
  type Listing,
} from "../model/listing.schema";

export async function getListings(): Promise<Listing[]> {
  const { data } = await apiClient.get<unknown>("listings");

  return listingsSchema.parse(data);
}

export async function getListingById(id: string): Promise<Listing | null> {
  const listings = await getListings();

  return listings.find((listing) => listing.id === id) ?? null;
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

  await apiClient.post(`listings/${listingId}/photos`, formData);
}

export async function createListingWithPhotos(
  payload: CreateListingPayload & { photos: File[] },
): Promise<Listing> {
  const listing = await createListing(payload);

  await Promise.all(
    payload.photos.map((photo) => uploadListingPhoto(listing.id, photo)),
  );

  const listings = await getListings();

  return listings.find((item) => item.id === listing.id) ?? listing;
}
