import type { Metadata } from "next";
import CategoryCard from "@/components/pages/catalog/category-card";
import { catalogCategories } from "@/data/catalog/categories";

export const metadata: Metadata = { title: "Каталог | ILMATE" };

export default function CatalogPage() {
  return (
    <section className="catalog-page">
      <h1>Кондиционеры</h1>
      <div className="category-grid">
        {catalogCategories.map((category) => (
          <CategoryCard key={category.href} category={category} />
        ))}
      </div>
    </section>
  );
}
