import { Route } from "../types";
import { createElement } from "../utils/dom";

import logoStar from "../assets/icons/logo-star.svg";
import cartIconUrl from "../assets/icons/cart.svg";
import schoolLogoUrl from "../assets/icons/rs-school-logo.svg";

export class LayoutView {
  private mainContainer: HTMLElement;
  private cartBadge!: HTMLElement;
  private navButtons: HTMLButtonElement[] = [];

  private createNavButton(route: Route, className: string, text?: string): HTMLButtonElement {
    const button = createElement("button", {
      className,
      text,
      attrs: { type: "button", "data-route": route },
    });
    this.navButtons.push(button);

    return button;
  }

  private fillLogo(logo: HTMLElement): void {
    const icon = createElement("img", {
      className: "logo__icon",
      attrs: { src: logoStar, alt: "" },
    });
    const text = createElement("span", {
      className: "logo__text",
      text: "Ink. House",
    });

    logo.append(icon, text);
  }

  private createHeader(): HTMLElement {
    const header = createElement("header", { className: "header" });
    const container = createElement("div", { className: "container header__inner" });

    const logoButton = this.createNavButton("about", "logo");

    this.fillLogo(logoButton);

    const nav = createElement("nav", { className: "nav" });
    const aboutButton = this.createNavButton("about", "nav__link", "О нас");
    const catalogButton = this.createNavButton("catalog", "nav__link", "Репродукции");

    const cartButton = this.createNavButton("cart", "nav__link nav__link-cart");
    cartButton.setAttribute("aria-label", "Корзина");
    const cartIcon = createElement("img", {
      className: "nav__cart-icon",
      attrs: {
        src: cartIconUrl,
        alt: "",
      },
    });

    this.cartBadge = createElement("span", { className: "cart-badge", text: "0" });

    cartButton.append(cartIcon, this.cartBadge);

    nav.append(aboutButton, catalogButton, cartButton);
    container.append(logoButton, nav);
    header.append(container);

    return header;
  }

  private createFooter(): HTMLElement {
    const footer = createElement("footer", { className: "footer" });
    const container = createElement("div", { className: "container footer__inner" });

    const brand = createElement("div", { className: "footer__brand" });

    const logo = createElement("div", { className: "logo" });
    this.fillLogo(logo);

    const copy = createElement("p", {
      className: "footer__copy",
      text: "Учебный командный проект RS School",
    });

    brand.append(logo, copy);

    const links = createElement("div", { className: "footer__links" });

    const repoLink = createElement("a", {
      attrs: {
        href: "https://github.com/AnnaVernadskaya/team-project-art-shop",
        target: "_blank",
        rel: "noreferrer",
      },
    });

    const githubIcon = createElement("span", {
      className: "footer__github-icon",
      attrs: { "aria-hidden": "true" },
    });

    repoLink.append(githubIcon, createElement("span", { text: "Репозиторий проекта" }));

    const schoolLink = createElement("a", {
      className: "footer__school-link",
      attrs: {
        href: "https://rs.school/",
        target: "_blank",
        rel: "noreferrer",
      },
    });

    const schoolLogo = createElement("img", {
      className: "footer__school-logo",
      attrs: { src: schoolLogoUrl, alt: "RS School" },
    });

    schoolLink.append(schoolLogo);
    links.append(repoLink, schoolLink);

    container.append(brand, links);
    footer.append(container);

    return footer;
  }

  constructor() {
    document.body.replaceChildren();

    const header = this.createHeader();

    this.mainContainer = createElement("main", {
      className: "main",
      attrs: { id: "app-content" },
    });

    const footer = this.createFooter();

    document.body.append(header, this.mainContainer, footer);
  }

  public getContentContainer(): HTMLElement {
    return this.mainContainer;
  }

  public updateCartBadge(totalItems: number): void {
    this.cartBadge.textContent = String(totalItems);
  }

  public setActiveRoute(activeRoute: Route): void {
    this.navButtons.forEach((btn) => {
      const isTarget = btn.dataset.route === activeRoute && !btn.classList.contains("logo");
      btn.classList.toggle("nav__link-active", isTarget);
    });
  }

  public bindNavigation(onNavigate: (route: Route) => void): void {
    this.navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const route = btn.dataset.route as Route | undefined;

        if (route) {
          onNavigate(route);
        }
      });
    });
  }
}
