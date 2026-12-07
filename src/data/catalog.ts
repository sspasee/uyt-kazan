import listing from "./products.json";
import type { Product, ProductSummary } from "./product";

export const products: Product[] = listing;

export const summaries: ProductSummary[] = products.map(({ id, slug, title, category, price, images }) => ({
  id, slug, title, category, price, images: images.slice(0, 1),
}));

export function selectProducts(ids: number[]) {
  return ids.flatMap((id) => {
    const product = products.find((item) => item.id === id);
    return product ? [product] : [];
  });
}
