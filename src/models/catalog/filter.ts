import type { Painting, CountryFilter } from "../../types";

export function getPaintingsByCountry(
  paintings: readonly Painting[],
  country: CountryFilter
): readonly Painting[] {
  if (country === "all") {
    return paintings;
  }

  return paintings.filter((painting) => painting.country === country);
}
