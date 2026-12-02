import type { Painting, PriceSort } from "../../types";

export function sortPaintingsByPrice(
  paintings: readonly Painting[],
  sort: PriceSort
): readonly Painting[] {
  if (sort === "default") {
    return paintings;
  }

  return [...paintings].sort((a, b) => {
    return sort === "asc" ? a.price - b.price : b.price - a.price;
  });
}
