const MAX_PRICE_DIGITS = 11;

/** Форматирует целое число с разделителями тысяч: 1000 → "1 000" */
export function formatPriceInput(value: number | undefined | null): string {
  if (value === undefined || value === null || Number.isNaN(value)) {
    return "";
  }

  return new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 0,
  }).format(value);
}

/** Достаёт целое число из строки с пробелами и прочими символами (макс. 11 цифр) */
export function parsePriceInput(raw: string): number | undefined {
  const digits = raw.replace(/\D/g, "").slice(0, MAX_PRICE_DIGITS);

  if (!digits) {
    return undefined;
  }

  const parsed = Number(digits);

  return Number.isFinite(parsed) ? parsed : undefined;
}
