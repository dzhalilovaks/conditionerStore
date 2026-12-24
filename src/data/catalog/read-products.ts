import "server-only";

import { readFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { z } from "zod";
import { categories } from "@/data/catalog/categories";
import { catalogProductsSchema } from "@/feed-import/haier-feed-schema";
import type { CatalogProduct } from "@/types/catalog";

const generatedDirectory = resolve("src/data/catalog/generated");
const currentSchema = z.object({ snapshot: z.uuid() });

async function readCurrentSnapshot() {
  let current: string;
  try {
    current = await readFile(join(generatedDirectory, "current.json"), "utf8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return null;
    throw error;
  }

  return currentSchema.parse(JSON.parse(current)).snapshot;
}

async function readSnapshotCategory(snapshot: string, slug: string): Promise<CatalogProduct[]> {
  const contents = await readFile(join(generatedDirectory, "snapshots", snapshot, `${slug}.json`), "utf8");
  const products = catalogProductsSchema.parse(JSON.parse(contents));
  if (products.some((product) => product.categorySlug !== slug)) {
    throw new Error("JSON содержит товары другого раздела");
  }
  return products;
}

export async function readCategoryProducts(slug: string): Promise<CatalogProduct[]> {
  if (!categories.some((category) => category.slug === slug)) {
    throw new Error("Неизвестный раздел каталога");
  }

  const snapshot = await readCurrentSnapshot();
  return snapshot ? readSnapshotCategory(snapshot, slug) : [];
}

export async function readProductBySlug(slug: string): Promise<CatalogProduct | undefined> {
  const snapshot = await readCurrentSnapshot();
  if (!snapshot) return;

  const groups = await Promise.all(
    categories.map((category) => readSnapshotCategory(snapshot, category.slug)),
  );
  return groups.flat().find((product) => product.slug === slug);
}
