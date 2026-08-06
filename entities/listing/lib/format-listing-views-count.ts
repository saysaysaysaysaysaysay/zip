export function formatListingViewsCount(count: number): string {
  const abs = Math.max(0, Math.trunc(count));
  const mod100 = abs % 100;
  const mod10 = abs % 10;

  let word = "просмотров";

  if (mod100 < 11 || mod100 > 14) {
    if (mod10 === 1) word = "просмотр";
    else if (mod10 >= 2 && mod10 <= 4) word = "просмотра";
  }

  return `${abs.toLocaleString("ru-RU")} ${word}`;
}
