import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { XMLParser, XMLValidator } from "fast-xml-parser";
import { categories } from "@/data/catalog/categories";
import { getProductDisplayName } from "@/data/catalog/product-display-name";
import type { CatalogProduct } from "@/types/catalog";
import { generatedDirectory, publishCatalog } from "./haier-catalog-files";
import { haierFeedSchema } from "./haier-feed-schema";

const categorySlugs = new Map(categories.map(({ title, slug }) => [title, slug]));
const arrayPaths = new Set([
  "rss.channel.item",
  "rss.channel.item.imagelink",
  "rss.channel.item.advantages.advantage",
  "rss.channel.item.options.section",
  "rss.channel.item.options.section.options.option",
  "rss.channel.item.files.file",
]);

function normalizeText(value: string) {
  return value.normalize("NFC").trim().replace(/\s+/gu, " ");
}

function productKey(product: Pick<CatalogProduct, "name" | "sourceCategory">) {
  return JSON.stringify([normalizeText(product.sourceCategory), normalizeText(product.name)]);
}

function decodeFeed(xml: string): Omit<CatalogProduct, "slug">[] {
  // The supplier uses three HTML entities in XML text outside CDATA.
  const normalized = xml.replace(
    /<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|(<!DOCTYPE\b)|&(ndash|mdash|shy);/g,
    (token, doctype: string | undefined, entity: string | undefined) => {
      if (doctype) throw new Error("DOCTYPE недопустим в фиде Haier");
      if (entity === "ndash") return "–";
      if (entity === "mdash") return "—";
      if (entity === "shy") return "\u00ad";
      return token;
    },
  );
  const validation = XMLValidator.validate(normalized);
  if (validation !== true) {
    throw new Error(`Некорректный XML, строка ${validation.err.line}: ${validation.err.msg}`);
  }

  const parser = new XMLParser({
    jPath: true,
    parseTagValue: false,
    isArray: (_name, path) => typeof path === "string" && arrayPaths.has(path),
  });
  const result = haierFeedSchema.safeParse(parser.parse(normalized));
  if (!result.success) {
    const details = result.error.issues.slice(0, 5).map((issue) =>
      `${issue.path.join(".")}: ${issue.message}`,
    );
    throw new Error(`Фид не прошёл проверку Zod:\n${details.join("\n")}`);
  }

  return result.data.rss.channel.item.map((item) => {
    const categorySlug = categorySlugs.get(normalizeText(item.parentcategory));
    if (!categorySlug) throw new Error(`Неизвестный раздел Haier: ${item.parentcategory}`);

    return {
      name: item.name,
      displayName: getProductDisplayName(item.name, item.category, categorySlug),
      categorySlug,
      sourceCategory: item.category,
      sourceUrl: item.url || null,
      price: Number(item.price.replace(",", ".")) || null,
      articles: item.all_articles.split(",").map((article) => article.trim()).filter(Boolean),
      images: item.imagelink.filter(Boolean),
      descriptionHtml: item.description || null,
      advantages: (typeof item.advantages === "object" ? item.advantages.advantage ?? [] : []).map((advantage) => ({
        name: advantage.name,
        image: advantage.imagelink || null,
        descriptionHtml: advantage.description || null,
      })),
      specifications: (typeof item.options === "object" ? item.options.section ?? [] : []).map((section) => ({
        name: section.name,
        options: typeof section.options === "object" ? section.options.option ?? [] : [],
      })),
      documents: typeof item.files === "object" ? item.files.file ?? [] : [],
    };
  });
}

function mergeProducts(previous: CatalogProduct[], incoming: Omit<CatalogProduct, "slug">[]) {
  const products = new Map(previous.map((product) => [productKey(product), product]));
  const slugs = new Set(previous.map((product) => product.slug));
  if (products.size !== previous.length || slugs.size !== previous.length) {
    throw new Error("В опубликованном каталоге повторяются ключи или slug");
  }

  const seen = new Set<string>();
  for (const product of incoming) {
    const key = productKey(product);
    if (seen.has(key)) throw new Error(`Повторяющийся ключ в фиде: ${key}`);
    seen.add(key);

    const existing = products.get(key);
    if (existing) {
      products.set(key, { ...product, slug: existing.slug });
      continue;
    }

    const baseSlug = normalizeText(product.name).toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "haier";
    let slug = baseSlug;
    for (let suffix = 2; slugs.has(slug); suffix += 1) slug = `${baseSlug}-${suffix}`;
    slugs.add(slug);
    products.set(key, { ...product, slug });
  }

  return categories.flatMap(({ slug }) =>
    [...products.values()].filter((product) => product.categorySlug === slug),
  );
}

async function main() {
  const { values } = parseArgs({ options: { file: { type: "string" } } });
  const file = values.file ?? join(generatedDirectory, "haier-feed.xml");
  const incoming = decodeFeed(await readFile(file, "utf8"));
  const { products, published } = await publishCatalog((previous) => mergeProducts(previous, incoming));
  console.log(`Записей в фиде: ${incoming.length}. Товаров в каталоге: ${products.length}.`);
  console.log(published ? "Опубликовано шесть JSON-файлов." : "Каталог уже актуален.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
