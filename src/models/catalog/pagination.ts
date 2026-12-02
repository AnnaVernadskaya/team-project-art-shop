import type { Painting } from "../../types";

const PAGE_SIZE = 6;

export function getPageCount(paintings: readonly Painting[]): number {
  return Math.ceil(paintings.length / PAGE_SIZE);
}

export function getPaintingsByPage(paintings: readonly Painting[], page: number): Painting[] {
  const start = (page - 1) * PAGE_SIZE;

  return paintings.slice(start, start + PAGE_SIZE);
}
