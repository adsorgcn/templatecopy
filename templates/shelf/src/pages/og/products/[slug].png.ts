// /og/products/<slug>.png — one share image per product (needs sharp).
import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../../site.config';
import { money } from '../../../lib/format';
import { loadSharp, productCard } from '../../../lib/og';
import { getProducts, getGlazes, glazesFor, priceFrom, type Product, type Glaze } from '../../../lib/shop';

export const getStaticPaths = (async () => {
  if (!(await loadSharp())) return [];
  const [products, glazes] = await Promise.all([getProducts(), getGlazes()]);
  return products
    .filter((p) => p.data.form && p.data.photos.length === 0)
    .map((product) => ({ params: { slug: product.id }, props: { product, glaze: glazesFor(product, glazes)[0] } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { product, glaze } = props as { product: Product; glaze: Glaze };
  const sharp = (await loadSharp())!;
  const d = product.data;
  const svg = await productCard({
    title: d.title,
    price: `${d.sizes.length > 1 ? 'from ' : ''}${money(priceFrom(product))}`,
    form: d.form!,
    glaze: { ...glaze.data },
    clay: d.clay,
    seed: product.id,
    dims: d.dimensions,
    brand: site.name,
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
