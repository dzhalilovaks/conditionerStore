import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, rmdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { z } from "zod";
import { categories } from "@/data/catalog/categories";
import type { CatalogProduct } from "@/types/catalog";
import { catalogProductsSchema } from "./haier-feed-schema";

export const generatedDirectory = resolve("src/data/catalog/generated");
const snapshotsDirectory = join(generatedDirectory, "snapshots");
const currentFile = join(generatedDirectory, "current.json");
const importLock = join(generatedDirectory, ".parse-lock");
const currentSchema = z.object({ snapshot: z.uuid() });

async function readPreviousCatalog() {
  let contents: string;
  try {
    contents = await readFile(currentFile, "utf8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      return { products: [], needsUpdate: false };
    }
    throw error;
  }

  const { snapshot } = currentSchema.parse(JSON.parse(contents));
  const sections = await Promise.all(categories.map(async ({ slug }) => {
    const section = await readFile(join(snapshotsDirectory, snapshot, `${slug}.json`), "utf8");
    const raw: unknown = JSON.parse(section);
    const products = catalogProductsSchema.parse(raw);
    if (products.some((product) => product.categorySlug !== slug)) {
      throw new Error(`Неверная категория в существующем файле ${slug}.json`);
    }
    const names = z.array(z.object({ displayName: z.string().optional() })).parse(raw);
    return { products, needsUpdate: names.some((product, index) => product.displayName !== products[index].displayName) };
  }));
  return {
    products: sections.flatMap((section) => section.products),
    needsUpdate: sections.some((section) => section.products.length > 0 && section.needsUpdate),
  };
}

export async function publishCatalog(merge: (previous: CatalogProduct[]) => CatalogProduct[]) {
  await mkdir(snapshotsDirectory, { recursive: true });
  try {
    await mkdir(importLock);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "EEXIST") {
      throw new Error("Публикация каталога уже запущена");
    }
    throw error;
  }

  try {
    const { products: previous, needsUpdate } = await readPreviousCatalog();
    const products = catalogProductsSchema.parse(merge(previous));
    if (!needsUpdate && JSON.stringify(previous) === JSON.stringify(products)) return { products, published: false };

    const snapshot = randomUUID();
    const snapshotDirectory = join(snapshotsDirectory, snapshot);
    const tempCurrentFile = join(generatedDirectory, `current-${snapshot}.tmp`);
    await mkdir(snapshotDirectory);
    try {
      for (const { slug } of categories) {
        const section = products.filter((product) => product.categorySlug === slug);
        await writeFile(join(snapshotDirectory, `${slug}.json`), JSON.stringify(section, null, 2) + "\n");
      }
      await writeFile(tempCurrentFile, JSON.stringify({ snapshot }) + "\n");
      await rename(tempCurrentFile, currentFile);
    } catch (error) {
      await rm(tempCurrentFile, { force: true });
      for (const { slug } of categories) {
        await rm(join(snapshotDirectory, `${slug}.json`), { force: true });
      }
      await rmdir(snapshotDirectory);
      throw error;
    }
    return { products, published: true };
  } finally {
    await rmdir(importLock);
  }
}
