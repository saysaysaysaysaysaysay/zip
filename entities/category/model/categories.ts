export type ListingCategory = {
  id: string;
  slug: string;
  title: string;
  subcategories?: ListingCategory[];
};

export const LISTING_CATEGORIES: ListingCategory[] = [
  {
    id: "zapchasti-dlya-transporta",
    slug: "zapchasti-dlya-transporta",
    title: "Запчасти для транспорта",
  },
  {
    id: "promyshlennoe-oborudovanie",
    slug: "promyshlennoe-oborudovanie",
    title: "Промышленное оборудование",
  },
  {
    id: "elektrooborudovanie",
    slug: "elektrooborudovanie",
    title: "Электрооборудование",
  },
  {
    id: "stanki-i-komplektuyushchie-dlya-stankov",
    slug: "stanki-i-komplektuyushchie-dlya-stankov",
    title: "Станки и комплектующие для станков",
  },
  {
    id: "metalloprokat",
    slug: "metalloprokat",
    title: "Металлопрокат",
  },
  {
    id: "instrument-i-prisposobleniya",
    slug: "instrument-i-prisposobleniya",
    title: "Инструмент и приспособления",
  },
];

export function getCategoryBySlug(slug: string) {
  return LISTING_CATEGORIES.find((category) => category.slug === slug) ?? null;
}

export function isCategorySlug(slug: string) {
  return LISTING_CATEGORIES.some((category) => category.slug === slug);
}
