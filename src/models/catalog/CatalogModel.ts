import type { Painting, CountryFilter, PriceSort } from "../../types";
import { shufflePaintings } from "./shuffle";
import { getPaintingsByCountry } from "./filter";
import { sortPaintingsByPrice } from "./sort";
import { getPageCount, getPaintingsByPage } from "./pagination";

export function createCatalogModel(paintings: readonly Painting[]) {
  const shuffledPaintings = shufflePaintings(paintings);

  function getResults(country: CountryFilter, sort: PriceSort, page: number) {
    const filteredPaintings = getPaintingsByCountry(shuffledPaintings, country);
    const sortedPaintings = sortPaintingsByPrice(filteredPaintings, sort);

    return {
      visiblePaintings: getPaintingsByPage(sortedPaintings, page),
      pageCount: getPageCount(sortedPaintings),
    };
  }

  return { getResults };
}
