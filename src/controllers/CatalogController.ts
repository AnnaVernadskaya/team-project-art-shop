import { paintings } from "../data/paintings";
import { renderCatalogPage } from "../views/CatalogView";
import type { Painting } from "../types";

export function renderCatalog(
  container: HTMLElement,
  onAddToCart: (painting: Painting) => void,
  isInCart: (painting: Painting) => boolean
): void {
  renderCatalogPage(container, paintings, onAddToCart, isInCart);
}
