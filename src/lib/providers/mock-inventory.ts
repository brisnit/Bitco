import { products } from "@/lib/data/products";
import type {
  FamilySlug,
  InventoryQuery,
  InventoryResult,
  Product,
} from "@/lib/types";
import type { InventoryProvider } from "./types";

/**
 * MOCK INVENTORY PROVIDER
 *
 * Serves the demonstration catalog in `src/lib/data/products.ts`.
 * `verifiedStock` is false, which is what stops the UI and the AI engine
 * from ever stating availability as confirmed fact.
 *
 * Swap for a real implementation (ERP / inventory API) by exporting a
 * different object from `src/lib/providers/index.ts`.
 */

const NOTICE =
  "Demonstration catalog. Availability shown is indicative only and is not a live stock position.";

function textBlob(p: Product): string {
  return [
    p.name,
    p.id,
    p.shortDescription,
    p.useCase,
    p.family,
    p.tags.join(" "),
    p.applications.join(" "),
    p.connection.join(" "),
    p.specs.map((s) => `${s.label} ${s.value}`).join(" "),
  ]
    .join(" ")
    .toLowerCase();
}

function matchesQuery(p: Product, q: InventoryQuery): boolean {
  if (q.families?.length && !q.families.includes(p.family)) return false;
  if (
    q.applications?.length &&
    !q.applications.some((a) => p.applications.includes(a))
  )
    return false;
  if (q.formation?.length && !q.formation.some((f) => p.formation.includes(f)))
    return false;
  if (
    q.cuttingStructure?.length &&
    !q.cuttingStructure.some((c) => p.cuttingStructure.includes(c))
  )
    return false;
  if (q.bearing?.length && !q.bearing.includes(p.bearing)) return false;
  if (q.condition?.length && !q.condition.some((c) => p.condition.includes(c)))
    return false;
  if (
    q.connection?.length &&
    !q.connection.some((c) =>
      p.connection.some((pc) => pc.toLowerCase().includes(c.toLowerCase())),
    )
  )
    return false;
  if (q.availability?.length && !q.availability.includes(p.availability))
    return false;
  if (q.diameterMin != null && p.diameter.max < q.diameterMin) return false;
  if (q.diameterMax != null && p.diameter.min > q.diameterMax) return false;

  if (q.q) {
    const needle = q.q.trim().toLowerCase();
    if (needle && !textBlob(p).includes(needle)) {
      // Fall back to token matching so "hard abrasive" still finds records.
      const tokens = needle.split(/\s+/).filter((t) => t.length > 2);
      const blob = textBlob(p);
      const hits = tokens.filter((t) => blob.includes(t)).length;
      if (!tokens.length || hits / tokens.length < 0.5) return false;
    }
  }
  return true;
}

function sortProducts(items: Product[], sort: InventoryQuery["sort"]): Product[] {
  const copy = [...items];
  switch (sort) {
    case "diameter-asc":
      return copy.sort((a, b) => a.diameter.min - b.diameter.min);
    case "diameter-desc":
      return copy.sort((a, b) => b.diameter.max - a.diameter.max);
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy;
  }
}

export const mockInventoryProvider: InventoryProvider = {
  id: "mock-inventory",
  capabilities: {
    verifiedStock: false,
    quantities: false,
    pricing: false,
  },

  async search(query) {
    const items = sortProducts(
      products.filter((p) => matchesQuery(p, query)),
      query.sort,
    );
    const result: InventoryResult = {
      items,
      total: items.length,
      verifiedStock: false,
      notice: NOTICE,
    };
    return result;
  },

  async getById(id) {
    return products.find((p) => p.id === id) ?? null;
  },

  async getBySlug(slug) {
    return products.find((p) => p.slug === slug) ?? null;
  },

  async listAll() {
    return products;
  },

  async listByFamily(family) {
    return products.filter((p) => p.family === (family as FamilySlug));
  },

  async getRelated(id) {
    const item = products.find((p) => p.id === id);
    if (!item) return [];
    const direct = item.related
      .map((r) => products.find((p) => p.id === r))
      .filter((p): p is Product => Boolean(p));
    if (direct.length >= 3) return direct.slice(0, 3);
    const sameFamily = products.filter(
      (p) => p.family === item.family && p.id !== item.id,
    );
    const merged = [...direct];
    for (const p of sameFamily) {
      if (merged.length >= 3) break;
      if (!merged.some((m) => m.id === p.id)) merged.push(p);
    }
    return merged.slice(0, 3);
  },
};
