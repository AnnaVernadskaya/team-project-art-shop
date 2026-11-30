import { COUNTRY_LABELS, type Painting } from "../types";
import { createElement } from "../utils/dom";

const PAGE_SIZE = 6;
const priceFormat = new Intl.NumberFormat("ru-RU");

export function renderCatalogPage(
  container: HTMLElement,
  paintings: readonly Painting[],
  onAddToCart: (painting: Painting) => void,
  isInCart: (painting: Painting) => boolean
): void {
  const page = createElement("div", { className: "shop-page" });

  const hero = createHeroSection();
  const catalog = createCatalogSection(paintings, onAddToCart, isInCart);
  const quote = createQuoteSection();

  page.append(hero, catalog, quote);
  container.append(page);
}

function createHeroSection(): HTMLElement {
  const section = createElement("section", { className: "shop-hero container" });

  const image = createElement("img", {
    className: "shop-hero__image",
    attrs: { src: "./images/hero-pigeon.png", alt: "" },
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

function shufflePaintings(paintings: readonly Painting[]): Painting[] {
  const shuffled = [...paintings];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled;
}

type CountryFilter = "all" | Painting["country"];

function getPaintingsByCountry(
  paintings: readonly Painting[],
  country: CountryFilter
): readonly Painting[] {
  if (country === "all") {
    return paintings;
  }

  return paintings.filter((painting) => painting.country === country);
}

type PriceSort = "default" | "asc" | "desc";

function sortPaintingsByPrice(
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

function createCatalogSection(
  paintings: readonly Painting[],
  onAddToCart: (painting: Painting) => void,
  isInCart: (painting: Painting) => boolean
): HTMLElement {
  const section = createElement("section", {
    className: "catalog container",
    attrs: { "aria-labelledby": "catalog-title" },
  });

  const heading = createElement("div", { className: "catalog__heading" });
  const title = createElement("h2", {
    className: "catalog__title",
    text: "Каталог картин",
    attrs: { id: "catalog-title" },
  });
  heading.append(title);

  const controls = createElement("div", { className: "catalog__controls" });
  const grid = createElement("ul", { className: "catalog__grid" });
  const emptyMessage = createElement("p", { text: "Картины не найдены" });
  const paginationContainer = createElement("div");

  const shuffledPaintings = shufflePaintings(paintings);

  function renderResults(results: readonly Painting[]): void {
    function renderPage(page: number): void {
      const start = (page - 1) * PAGE_SIZE;
      const visiblePaintings = results.slice(start, start + PAGE_SIZE);

      grid.replaceChildren(
        ...visiblePaintings.map((painting) => createCard(painting, onAddToCart, isInCart))
      );
    }

    renderPage(1);
    emptyMessage.hidden = results.length > 0;
    paginationContainer.replaceChildren();

    const pageCount = Math.ceil(results.length / PAGE_SIZE);

    if (pageCount > 1) {
      paginationContainer.append(createPagination(pageCount, renderPage));
    }
  }

  let selectedCountry: CountryFilter = "all";
  let selectedSort: PriceSort = "default";

  function updateResults(): void {
    const filteredPaintings = getPaintingsByCountry(shuffledPaintings, selectedCountry);
    const sortedPaintings = sortPaintingsByPrice(filteredPaintings, selectedSort);

    renderResults(sortedPaintings);
  }

  controls.append(
    createFilters((country) => {
      selectedCountry = country;
      updateResults();
    }),
    createSort((sort) => {
      selectedSort = sort;
      updateResults();
    })
  );

  section.append(heading, controls, grid, emptyMessage, paginationContainer);
  updateResults();

  return section;
}

function createFilters(onCountryChange: (country: CountryFilter) => void): HTMLElement {
  const filters = createElement("div", {
    className: "catalog__filters",
    attrs: { role: "group", "aria-label": "Фильтр по стране" },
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
      src: `./images/${painting.image}`,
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
    text: "В корзину",
    attrs: {
      type: "button",
      "aria-label": `Добавить «${painting.title}» в корзину`,
    },
  });

  function updateButton(): void {
    const added = isInCart(painting);

    button.textContent = added ? "В корзине" : "В корзину";
    button.classList.toggle("catalog-card__button--in-cart", added);
    button.setAttribute(
      "aria-label",
      added
        ? `В корзине: «${painting.title}». Добавить ещё`
        : `В корзину: добавить «${painting.title}»`
    );
  }

  button.addEventListener("click", () => {
    onAddToCart(painting);
    updateButton();
  });

  updateButton();

  card.append(image, author, country, title, details, price, button);

  return card;
}

function createPagination(pageCount: number, onPageChange: (page: number) => void): HTMLElement {
  let currentPage = 1;

  const pagination = createElement("nav", {
    className: "catalog__pagination",
    attrs: { "aria-label": "Страницы каталога" },
  });

  const previousButton = createPageButton("‹", "Предыдущая страница");
  const nextButton = createPageButton("›", "Следующая страница");
  const pageButtons: HTMLButtonElement[] = [];

  function updateButtonsState(): void {
    previousButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === pageCount;

    pageButtons.forEach((button, index) => {
      if (index + 1 === currentPage) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  function goToPage(page: number): void {
    if (page < 1 || page > pageCount || page === currentPage) return;

    currentPage = page;
    onPageChange(page);
    updateButtonsState();
  }

  previousButton.addEventListener("click", () => goToPage(currentPage - 1));
  nextButton.addEventListener("click", () => goToPage(currentPage + 1));

  pagination.append(previousButton);

  for (let page = 1; page <= pageCount; page += 1) {
    const button = createPageButton(String(page), `Страница ${page}`);

    button.addEventListener("click", () => goToPage(page));
    pageButtons.push(button);
    pagination.append(button);
  }

  pagination.append(nextButton);
  updateButtonsState();

  return pagination;
}

function createPageButton(text: string, label: string): HTMLButtonElement {
  return createElement("button", {
    className: "catalog__page",
    text,
    attrs: { type: "button", "aria-label": label },
  });
}

function createQuoteSection(): HTMLElement {
  const section = createElement("section", {
    className: "shop-quote",
    attrs: { "aria-label": "Цитата об искусстве" },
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
