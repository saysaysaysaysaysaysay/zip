export type ListingCategory = {
  id: string;
  slug: string;
  title: string;
  subcategories?: ListingCategory[];
};

function subcategory(slug: string, title: string): ListingCategory {
  return { id: slug, slug, title };
}

function withOther(
  parentSlug: string,
  items: ListingCategory[],
): ListingCategory[] {
  return [
    ...items,
    subcategory(`${parentSlug}-drugoe`, "Другое"),
  ];
}

export const LISTING_CATEGORIES: ListingCategory[] = [
  {
    id: "zapchasti-dlya-transporta",
    slug: "zapchasti-dlya-transporta",
    title: "Запчасти для транспорта",
    subcategories: withOther("zapchasti-dlya-transporta", [
      subcategory("dlya-avtomobiley", "Для автомобилей"),
      subcategory("dlya-mototsiklov", "Для мотоциклов"),
      subcategory("dlya-gruzovikov", "Для грузовиков"),
      subcategory("dlya-spetstekhniki", "Для спецтехники"),
      subcategory("dlya-vodnogo-transporta", "Для водного транспорта"),
    ]),
  },
  {
    id: "promyshlennoe-oborudovanie",
    slug: "promyshlennoe-oborudovanie",
    title: "Промышленное оборудование",
    subcategories: withOther("promyshlennoe-oborudovanie", [
      subcategory("elektrodvigateli", "Электродвигатели"),
      subcategory("nasosy", "Насосы"),
      subcategory("otopitelnoe-oborudovanie", "Отопительное оборудование"),
      subcategory("konditsionery", "Кондиционеры"),
      subcategory("reduktory", "Редукторы"),
    ]),
  },
  {
    id: "elektrooborudovanie",
    slug: "elektrooborudovanie",
    title: "Электрооборудование",
    subcategories: withOther("elektrooborudovanie", [
      subcategory("transformatory", "Трансформаторы"),
      subcategory("avtomaty", "Автоматы"),
      subcategory("rele", "Реле"),
      subcategory("generatory", "Генераторы"),
      subcategory("preobrazovateli", "Преобразователи"),
      subcategory("osveshchenie", "Освещение"),
      subcategory("radioapparatura", "Радиоаппаратура"),
    ]),
  },
  {
    id: "stanki-i-komplektuyushchie-dlya-stankov",
    slug: "stanki-i-komplektuyushchie-dlya-stankov",
    title: "Станки и комплектующие для станков",
    subcategories: withOther("stanki-i-komplektuyushchie-dlya-stankov", [
      subcategory("stanki-v-sbore", "Станки в сборе"),
      subcategory("zapchasti-k-stankam", "Запчасти к станкам"),
    ]),
  },
  {
    id: "metalloprokat",
    slug: "metalloprokat",
    title: "Металлопрокат",
    subcategories: withOther("metalloprokat", [
      subcategory("armatura", "Арматура"),
      subcategory("shveller", "Швеллер"),
      subcategory("ugolok", "Уголок"),
      subcategory("spetsstal", "Спецсталь"),
      subcategory("stalnoy-list", "Стальной лист"),
    ]),
  },
  {
    id: "instrument-i-prisposobleniya",
    slug: "instrument-i-prisposobleniya",
    title: "Инструмент и приспособления",
    subcategories: withOther("instrument-i-prisposobleniya", [
      subcategory("spetsinstrument", "Специнструмент"),
      subcategory("benzoinstrument", "Бензоинструмент"),
      subcategory("elektroinstrument", "Электроинструмент"),
      subcategory("ruchnoy-instrument", "Ручной инструмент"),
    ]),
  },
];

export function getCategoryBySlug(slug: string) {
  for (const category of LISTING_CATEGORIES) {
    if (category.slug === slug) {
      return category;
    }

    const subcategoryMatch = category.subcategories?.find(
      (item) => item.slug === slug,
    );

    if (subcategoryMatch) {
      return subcategoryMatch;
    }
  }

  return null;
}

export function getParentCategory(slug: string) {
  return (
    LISTING_CATEGORIES.find((category) =>
      category.subcategories?.some((item) => item.slug === slug),
    ) ?? null
  );
}

export function isCategorySlug(slug: string) {
  return getCategoryBySlug(slug) !== null;
}

export function getCategorySubcategories(categorySlug: string) {
  return (
    LISTING_CATEGORIES.find((category) => category.slug === categorySlug)
      ?.subcategories ?? []
  );
}

export function isValidCategoryPair(
  categorySlug: string,
  subcategorySlug: string,
) {
  return getCategorySubcategories(categorySlug).some(
    (item) => item.slug === subcategorySlug,
  );
}
