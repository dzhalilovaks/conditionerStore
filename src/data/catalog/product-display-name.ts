import { categories } from "@/data/catalog/categories";

export function getEquipmentType(sourceCategory: string, categorySlug: string) {
  const parent = categories.find((category) => category.slug === categorySlug)?.title ?? "";
  const path = sourceCategory.startsWith(parent + ", ")
    ? sourceCategory.slice(parent.length + 2)
    : sourceCategory;
  const parts = path.split(", ").map((part) => part.trim()).filter(Boolean);
  const equipment = parts.filter((part) =>
    !/^серия\s/iu.test(part) && !/^R\d+[A-Z]*$/iu.test(part),
  ).at(-1) ?? parent;

  return equipment;
}

export function getProductDisplayName(name: string, sourceCategory: string, categorySlug: string) {
  return [getEquipmentType(sourceCategory, categorySlug), name].filter(Boolean).join(" ");
}
