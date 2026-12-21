import type { Metadata } from "next";
import CategoryCard from "@/components/pages/catalog/category-card";
import { categories } from "@/data/catalog/categories";

export const metadata: Metadata = { title: "Каталог | ILMATE" };

export default function CatalogPage() {
  return (
    <section className="catalog-page">
      <h1>Кондиционеры</h1>
      <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </section>
  );
}
