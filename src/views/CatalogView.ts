import { COUNTRY_LABELS, type Painting, type CountryFilter, type PriceSort } from "../types";

import { createElement } from "../utils/dom";
import heroPigeon from "../assets/images/hero-pigeon.png";

const priceFormat = new Intl.NumberFormat("ru-RU");

interface CatalogViewHandlers {
  onCountryChange: (country: CountryFilter) => void;
  onSortChange: (sort: PriceSort) => void;
  onPageChange: (page: number) => void;
  onAddToCart: (painting: Painting) => void;
  isInCart: (painting: Painting) => boolean;
}

export function renderCatalogPage(container: HTMLElement, handlers: CatalogViewHandlers) {
  const page = createElement("div", { className: "shop-page" });

  const hero = createHeroSection();
  const catalog = createCatalogSection(handlers);
  const quote = createQuoteSection();

  page.append(hero, catalog.section, quote);
  container.append(page);

  return {
    renderResults: catalog.renderResults,
  };
}

function createHeroSection(): HTMLElement {
  const section = createElement("section", { className: "shop-hero container" });

  const image = createElement("img", {
    className: "shop-hero__image",
    attrs: { src: heroPigeon, alt: "" },
  });

  const content = createElement("div");
  const title = createElement("h1", {
    className: "shop-hero__title",
    text: "Реплики картин от ",
  });
  const brand = createElement("span", { text: "Ink. House" });
  title.append(brand);

  const description = createElement("p", {
    className: "shop-hero__description",
    text: "Репродукции на бумаге и холсте",
  });

  content.append(title, description);
  section.append(image, content);

  return section;
}

function createCatalogSection(handlers: CatalogViewHandlers) {
  const section = createElement("section", {
    className: "catalog container",
  });

  const heading = createElement("div", {
    className: "catalog__heading",
  });

  const title = createElement("h2", {
    className: "catalog__title",
    text: "Каталог картин",
  });

  heading.append(title);

  const controls = createElement("div", {
    className: "catalog__controls",
  });

  const grid = createElement("ul", {
    className: "catalog__grid",
  });

  const emptyMessage = createElement("p", {
    text: "Картины не найдены",
  });

  const paginationContainer = createElement("div");

  function renderResults(
    visiblePaintings: readonly Painting[],
    pageCount: number,
    currentPage: number
  ): void {
    grid.replaceChildren(
      ...visiblePaintings.map((painting) =>
        createCard(painting, handlers.onAddToCart, handlers.isInCart)
      )
    );

    emptyMessage.hidden = visiblePaintings.length > 0;

    paginationContainer.replaceChildren();

    if (pageCount > 1) {
      paginationContainer.append(createPagination(pageCount, currentPage, handlers.onPageChange));
    }
  }

  controls.append(createFilters(handlers.onCountryChange), createSort(handlers.onSortChange));

  section.append(heading, controls, grid, emptyMessage, paginationContainer);

  return { section, renderResults };
}

function createFilters(onCountryChange: (country: CountryFilter) => void): HTMLElement {
  const filters = createElement("div", {
    className: "catalog__filters",
  });

  const countries = Object.keys(COUNTRY_LABELS) as Painting["country"][];
  const options: CountryFilter[] = ["all", ...countries];
  let activeButton: HTMLButtonElement | undefined;

  for (const country of options) {
    const isAll = country === "all";
    const button = createElement("button", {
      className: "catalog__filter",
      text: isAll ? "Все" : COUNTRY_LABELS[country],
      attrs: {
        type: "button",
        "aria-pressed": String(isAll),
      },
    });

    if (isAll) {
      activeButton = button;
    }

    button.addEventListener("click", () => {
      if (button === activeButton) return;

      activeButton?.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-pressed", "true");
      activeButton = button;

      onCountryChange(country);
    });

    filters.append(button);
  }

  return filters;
}

function createSort(onSortChange: (sort: PriceSort) => void): HTMLLabelElement {
  const label = createElement("label", {
    className: "catalog__sort",
    text: "Сортировка",
  });

  const select = createElement("select", {
    className: "catalog__sort-select",
  });

  const options: { value: PriceSort; text: string }[] = [
    { value: "default", text: "По умолчанию" },
    { value: "asc", text: "Сначала дешевле" },
    { value: "desc", text: "Сначала дороже" },
  ];

  for (const { value, text } of options) {
    select.append(createElement("option", { text, attrs: { value } }));
  }

  select.addEventListener("change", () => {
    const value = select.value;

    if (value === "default" || value === "asc" || value === "desc") {
      onSortChange(value);
    }
  });

  label.append(select);

  return label;
}

function createCard(
  painting: Painting,
  onAddToCart: (painting: Painting) => void,
  isInCart: (painting: Painting) => boolean
): HTMLLIElement {
  const card = createElement("li", { className: "catalog-card" });

  const image = createElement("img", {
    className: "catalog-card__image",
    attrs: {
      src: painting.image,
      alt: painting.title,
      loading: "lazy",
    },
  });

  const author = createElement("p", {
    className: "catalog-card__author",
    text: painting.artist,
  });

  const country = createElement("p", {
    className: "catalog-card__country",
    text: COUNTRY_LABELS[painting.country],
  });

  const title = createElement("h3", {
    className: "catalog-card__title",
    text: painting.title,
  });

  const size = painting.size.replace("x", "×");
  const details = createElement("p", {
    className: "catalog-card__details",
    text: `${painting.medium} · ${size} см`,
  });

  const price = createElement("p", {
    className: "catalog-card__price",
    text: `${priceFormat.format(painting.price)} ₽`,
  });

  const button = createElement("button", {
    className: "catalog-card__button",
    attrs: { type: "button" },
  });

  function updateButton(): void {
    const added = isInCart(painting);

    button.textContent = added ? "В корзине" : "В корзину";
    button.classList.toggle("catalog-card__button--in-cart", added);
  }

  button.addEventListener("click", () => {
    onAddToCart(painting);
    updateButton();
  });

  updateButton();

  card.append(image, author, country, title, details, price, button);

  return card;
}

function createPagination(
  pageCount: number,
  currentPage: number,
  onPageChange: (page: number) => void
): HTMLElement {
  const pagination = createElement("nav", {
    className: "catalog__pagination",
  });

  const previousButton = createPageButton("‹");
  const nextButton = createPageButton("›");

  previousButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === pageCount;

  previousButton.addEventListener("click", () => onPageChange(currentPage - 1));

  nextButton.addEventListener("click", () => onPageChange(currentPage + 1));

  pagination.append(previousButton);

  for (let page = 1; page <= pageCount; page += 1) {
    const button = createPageButton(String(page));

    if (page === currentPage) {
      button.setAttribute("aria-current", "page");
    }

    button.addEventListener("click", () => {
      if (page !== currentPage) {
        onPageChange(page);
      }
    });

    pagination.append(button);
  }

  pagination.append(nextButton);

  return pagination;
}

function createPageButton(text: string): HTMLButtonElement {
  return createElement("button", {
    className: "catalog__page",
    text,
    attrs: { type: "button" },
  });
}

function createQuoteSection(): HTMLElement {
  const section = createElement("section", {
    className: "shop-quote",
  });

  const figure = createElement("figure", { className: "container" });
  const quote = createElement("blockquote", {
    text: "«В каждой картине есть свой взгляд на мир, и то, как мы её воспринимаем, зависит от того, как смотрим на мир мы сами».",
  });
  const author = createElement("figcaption", {
    text: "Джон Бергер, «Искусство\u00A0видеть»",
  });

  figure.append(quote, author);
  section.append(figure);

  return section;
}
