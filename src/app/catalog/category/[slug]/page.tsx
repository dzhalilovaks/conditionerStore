import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/data/catalog/categories";
import { readCategoryProducts } from "@/data/catalog/read-products";
import ProductCard from "@/components/pages/catalog/product-card";
import CatalogFilters from "@/components/pages/catalog/catalog-filters";
import { filterCatalogProducts, getCatalogFilterOptions, readCatalogFilters } from "@/data/catalog/filters";
import type { CatalogCategoryPageProps, CategoryProductsProps } from "@/types/catalog";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

function getCategory(slug: string) {
  const category = categories.find((entry) => entry.slug === slug);
  if (!category) notFound();
  return category;
}

export async function generateMetadata({ params }: CatalogCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);

  return { title: `${category.title} | ILMATE` };
}

async function CategoryProducts({ slug, searchParams }: CategoryProductsProps) {
  await io();
  const products = await readCategoryProducts(slug);
  if (products.length === 0) {
    return <p className="text-muted-foreground">Товары пока не добавлены</p>;
  }

  const values = readCatalogFilters(await searchParams);
  const { options, priceRange } = getCatalogFilterOptions(products);
  const filtered = filterCatalogProducts(products, values);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <CatalogFilters slug={slug} values={values} options={options} priceRange={priceRange} />
      <div className="min-w-0 space-y-4">
        <p role="status" className="text-sm text-muted-foreground">Найдено товаров: {filtered.length}</p>
        {filtered.length === 0 && <p>По выбранным фильтрам товаров нет</p>}
        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {filtered.map((product) => (
        <ProductCard
          key={product.slug}
          product={{
            displayName: product.displayName,
            images: product.images.slice(0, 1),
            articles: product.articles.slice(0, 1),
            price: product.price,
          }}
        />
      ))}
        </div>
      </div>
    </div>
  );
}

async function CategoryContent({ params, searchParams }: CatalogCategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);

  return (
    <>
      <h1 className="text-2xl sm:text-3xl">{category.title}</h1>
      <Suspense fallback={<p role="status" className="text-muted-foreground">Загружаем товары…</p>}>
        <CategoryProducts slug={slug} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

export default function CatalogCategoryPage({ params, searchParams }: CatalogCategoryPageProps) {
  return (
    <section className="space-y-4 sm:space-y-6">
      <Link
        href="/catalog"
        className={buttonVariants({ variant: "outline", size: "lg", className: "motion-reduce:transition-none" })}
      >
        <ArrowLeft aria-hidden="true" />
        Назад в каталог
      </Link>
      <Suspense fallback={<p role="status" className="text-muted-foreground">Загружаем раздел…</p>}>
        <CategoryContent params={params} searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
