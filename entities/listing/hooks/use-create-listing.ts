"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createListingWithPhotos } from "../api/listings-api";
import { listingKeys } from "../api/listings.keys";

type CreateListingInput = {
  title: string;
  description: string;
  price: number;
  categorySlug: string;
  subcategorySlug: string;
  photos: File[];
};

export function useCreateListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateListingInput) => createListingWithPhotos(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: listingKeys.all });
    },
  });
}
