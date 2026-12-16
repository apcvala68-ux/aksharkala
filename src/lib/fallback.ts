import catalogue from "@/data/catalogue.json";

/**
 * Read-only snapshot of the catalogue, used when MongoDB is unreachable (for
 * example a fresh deployment without MONGODB_URI). It is generated from the
 * original Supabase export and keeps the public pages usable instead of empty.
 */
type Doc = Record<string, unknown> & { id: number };

const products = catalogue.products as Doc[];
const collections = catalogue.collections as Doc[];
const links = catalogue.links as { collection_id: number; product_id: number; sort_order: number }[];
const sections = catalogue.sections as (Doc & { section_key: string; content: unknown })[];

export function fallbackCollections() {
  return collections
    .filter((c) => c.is_active !== false)
    .sort((a, b) => Number(a.sort_order) - Number(b.sort_order))
    .map((c) => ({
      ...c,
      product_count: links.filter((l) => l.collection_id === c.id).length,
    }));
}

export function fallbackCollection(slug: string) {
  const collection = collections.find((c) => c.slug === slug && c.is_active !== false);
  if (!collection) return null;

  const orderedIds = links
    .filter((l) => l.collection_id === collection.id)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((l) => l.product_id);

  return {
    collection,
    products: orderedIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Doc => Boolean(p)),
  };
}

export function fallbackProductList() {
  return products.map((p) => ({ id: p.id, title: p.title }));
}

export function fallbackProduct(id: number) {
  const product = products.find((p) => p.id === id);
  if (!product) return null;
  return {
    product,
    related: products.filter((p) => p.id !== id && p.category === product.category).slice(0, 4),
  };
}

export function fallbackSections() {
  return Object.fromEntries(sections.map((s) => [s.section_key, s.content]));
}
