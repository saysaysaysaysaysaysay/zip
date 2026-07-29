export function getListingPhotoUrl(url: string) {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return url.startsWith("/") ? url : `/${url}`;
}

export function getListingCoverUrl(photoUrls: string[]) {
  const firstPhoto = photoUrls[0];

  return firstPhoto ? getListingPhotoUrl(firstPhoto) : null;
}
