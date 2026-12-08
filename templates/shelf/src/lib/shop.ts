// Data helpers: read products, glazes and categories once and shape them for pages.
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';
import { CLAY_COLOR, type Clay } from './pottery';

export type Product = CollectionEntry<'products'>;
export type Glaze = CollectionEntry<'glazes'>;
export type Category = CollectionEntry<'categories'>;

export async function getProducts(): Promise<Product[]> {
  const all = await getCollection('products');
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export async function getGlazes(): Promise<Map<string, Glaze>> {
  const all = await getCollection('glazes');
  return new Map(all.map((g) => [g.id, g]));
}

export async function getCategories(): Promise<Category[]> {
  const all = await getCollection('categories');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const productUrl = (p: Product) => `/products/${p.id}/`;
export const categoryUrl = (id: string) => `/shop/${id}/`;

/** Lowest price across sizes. */
export const priceFrom = (p: Product) =>
  p.data.sizes.length ? Math.min(...p.data.sizes.map((s) => s.price)) : p.data.price;

export const hasRange = (p: Product) => p.data.sizes.length > 1 && new Set(p.data.sizes.map((s) => s.price)).size > 1;

export const firingOf = (p: Product) => p.data.firing ?? site.firing.number;

export const soldOut = (p: Product) => p.data.left <= 0;

export const clayColor = (clay: string) => CLAY_COLOR[clay as Clay] ?? clay;

/** The glazes a product comes in, in the order the product lists them. */
export function glazesFor(p: Product, map: Map<string, Glaze>): Glaze[] {
  return p.data.glazes.map((ref) => {
    const g = map.get(ref.id);
    if (!g) throw new Error(`Product "${p.id}" lists glaze "${ref.id}", which is not in src/content/glazes.json`);
    return g;
  });
}

export function stockNote(p: Product): string {
  const { left, made } = p.data;
  if (left <= 0) return 'Sold out';
  if (left <= 5) return `Last ${left}`;
  return `${left} of ${made} left`;
}
