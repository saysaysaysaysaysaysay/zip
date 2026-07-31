export function formatListingPrice(price: number | null | undefined) {
  if (price === null || price === undefined) {
    return "Цена не указана";
  }

  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(price);
}
