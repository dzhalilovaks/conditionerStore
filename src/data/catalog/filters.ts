import { getEquipmentType } from "@/data/catalog/product-display-name";
import type { CatalogFilterValues, CatalogProduct, CatalogSearchParams } from "@/types/catalog";

function readPrice(value: string | string[] | undefined) {
  if (typeof value !== "string" || !/^\d+(?:[.,]\d+)?$/.test(value)) return null;
  const price = Number(value.replace(",", "."));
  return Number.isFinite(price) ? price : null;
}

export function readCatalogFilters(params: CatalogSearchParams): CatalogFilterValues {
  const equipment = params.equipment;
  return {
    minPrice: readPrice(params.minPrice),
    maxPrice: readPrice(params.maxPrice),
    equipment: typeof equipment === "string" ? [equipment] : equipment ?? [],
  };
}

export function filterCatalogProducts(products: CatalogProduct[], values: CatalogFilterValues) {
  return products.filter((product) => {
    if (values.equipment.length && !values.equipment.includes(getEquipmentType(product.sourceCategory, product.categorySlug))) {
      return false;
    }
    if (values.minPrice === null && values.maxPrice === null) return true;
    if (product.price === null) return false;
    return (values.minPrice === null || product.price >= values.minPrice)
      && (values.maxPrice === null || product.price <= values.maxPrice);
  });
}

export function getCatalogFilterOptions(products: CatalogProduct[]) {
  const counts = new Map<string, number>();
  const prices: number[] = [];
  for (const product of products) {
    const equipment = getEquipmentType(product.sourceCategory, product.categorySlug);
    counts.set(equipment, (counts.get(equipment) ?? 0) + 1);
    if (product.price !== null) prices.push(product.price);
  }
  return {
    options: [...counts].sort(([a], [b]) => a.localeCompare(b, "ru")).map(([value, count]) => ({ value, count })),
    priceRange: prices.length ? { min: Math.min(...prices), max: Math.max(...prices) } : null,
  };
}
