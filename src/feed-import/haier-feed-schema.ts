import { z } from "zod";
import type { CatalogProduct } from "@/types/catalog";
import { getProductDisplayName } from "@/data/catalog/product-display-name";

const requiredText = z.string().trim().min(1);
const optionalText = z.string().trim().optional().default("");
const optionSchema = z.object({ name: optionalText, value: optionalText });
const documentSchema = z.object({ name: optionalText, url: requiredText });

const sectionSchema = z.object({
  name: optionalText,
  options: z.union([z.literal(""), z.object({ option: z.array(optionSchema).optional() })]).optional(),
});

const advantageSchema = z.object({
  name: optionalText,
  imagelink: optionalText,
  description: optionalText,
});

const itemSchema = z.object({
  name: requiredText,
  category: requiredText,
  parentcategory: requiredText,
  price: optionalText.refine(
    (value) => value === "" || (/^\d+(?:[.,]\d+)?$/.test(value) && Number.isFinite(Number(value.replace(",", ".")))),
    "Некорректная цена",
  ),
  url: optionalText,
  all_articles: optionalText,
  description: optionalText,
  imagelink: z.array(optionalText).optional().default([]),
  advantages: z.union([z.literal(""), z.object({ advantage: z.array(advantageSchema).optional() })]).optional(),
  options: z.union([z.literal(""), z.object({ section: z.array(sectionSchema).optional() })]).optional(),
  files: z.union([z.literal(""), z.object({ file: z.array(documentSchema).optional() })]).optional(),
});

export const haierFeedSchema = z.object({
  rss: z.object({ channel: z.object({ item: z.array(itemSchema).min(1) }) }),
});

export const catalogProductsSchema = z.array(z.object({
  slug: requiredText,
  name: requiredText,
  displayName: requiredText.optional(),
  categorySlug: requiredText,
  sourceCategory: requiredText,
  sourceUrl: z.string().nullable(),
  price: z.number().positive().nullable(),
  articles: z.array(z.string()),
  images: z.array(z.string()),
  descriptionHtml: z.string().nullable(),
  advantages: z.array(z.object({
    name: z.string(),
    image: z.string().nullable(),
    descriptionHtml: z.string().nullable(),
  })),
  specifications: z.array(z.object({ name: z.string(), options: z.array(optionSchema) })),
  documents: z.array(documentSchema),
}).transform((product) => ({
  ...product,
  displayName: getProductDisplayName(product.name, product.sourceCategory, product.categorySlug),
}))) satisfies z.ZodType<CatalogProduct[]>;
