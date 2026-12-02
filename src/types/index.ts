export type CountryCategory = "france" | "germany" | "england";

export type CountryFilter = "all" | CountryCategory;

export const COUNTRY_LABELS: Record<CountryCategory, string> = {
  france: "Франция",
  germany: "Германия",
  england: "Англия",
};

export interface Painting {
  id: string;
  title: string;
  artist: string;
  country: CountryCategory;
  medium: string;
  size: string;
  price: number;
  image: string;
}

export interface CartItem {
  product: Painting;
  quantity: number;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  total: number;
}

export type PriceSort = "default" | "asc" | "desc";

export type Route = "about" | "catalog" | "cart";
