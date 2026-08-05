import { ListingDetails, type Listing } from "@/entities/listing";

import { ListingSeller } from "./listing-seller";

type ListingPanelProps = {
  listing: Listing;
};

export function ListingPanel({ listing }: ListingPanelProps) {
  return (
    <ListingDetails
      listing={listing}
      aside={
        <ListingSeller
          userId={listing.authorUserId}
          name={listing.authorName}
          image={listing.authorImage}
        />
      }
    />
  );
}
