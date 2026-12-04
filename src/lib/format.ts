export function largeArtwork(url: string) {
  return url.replace("100x100bb", "600x600bb");
}

export function releaseYear(date: string) {
  return date.slice(0, 4);
}

export function formatPrice(price?: number, currency?: string) {
  if (price == null) return "-";
  return `${price.toFixed(2)} ${currency ?? ""}`.trim();
}
