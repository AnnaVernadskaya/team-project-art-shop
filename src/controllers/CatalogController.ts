import { paintings } from "../data/paintings";
import { renderCatalogPage } from "../views/CatalogView";
import { createCatalogModel } from "../models/catalog/CatalogModel";
import type { Painting, CountryFilter, PriceSort } from "../types";

export function renderCatalog(
  container: HTMLElement,
  onAddToCart: (painting: Painting) => void,
  isInCart: (painting: Painting) => boolean
): void {
  const model = createCatalogModel(paintings);

  let selectedCountry: CountryFilter = "all";
  let selectedSort: PriceSort = "default";
  let currentPage = 1;

  const view = renderCatalogPage(container, {
    onCountryChange: (country) => {
      selectedCountry = country;
      currentPage = 1;
      updateResults();
    },

    onSortChange: (sort) => {
      selectedSort = sort;
      currentPage = 1;
      updateResults();
    },

    onPageChange: (page) => {
      currentPage = page;
      updateResults();
    },

    onAddToCart,
    isInCart,
  });

  function updateResults(): void {
    const { visiblePaintings, pageCount } = model.getResults(
      selectedCountry,
      selectedSort,
      currentPage
    );

    view.renderResults(visiblePaintings, pageCount, currentPage);
  }

  updateResults();
}
