import { paginate } from "./pagination";

import type { Request } from "express";

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface SearchResult {
  items: Product[];
  page: number;
  total: number;
  query: string;
}

export function normalizeQuery(raw: string | undefined): string | null {
  if (raw == null) return null;
  const trimmed = raw.trim();
  if (trimmed.length === 0) return null;
  return trimmed;
}

export function parsePage(raw: any): number {
  const DEFAULT_PAGE = 1;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return DEFAULT_PAGE;
  return Math.floor(n);
}

export function parseSize(raw: any): number {
  const DEFAULT_SIZE = 10;
  const MAX_SIZE = 50;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return DEFAULT_SIZE;
  const clamped = Math.floor(n);
  return clamped > MAX_SIZE ? MAX_SIZE : clamped;
}

export function searchProducts(
  products: Product[],
  query: string,
  page: number,
  size: number
): SearchResult {
  const normalizedQuery = normalizeQuery(query);
  if (normalizedQuery === null) {
    throw new Error("q parameter required");
  }

  const lower = normalizedQuery.toLowerCase();
  const matches = products.filter((p) => p.name.toLowerCase().includes(lower));

  const pageNumber = parsePage(page);
  const pageSize = parseSize(size);

  const paged = paginate(matches, pageNumber, pageSize);

  return {
    items: paged.items,
    page: paged.page,
    total: matches.length,
    query: normalizedQuery,
  };
}
