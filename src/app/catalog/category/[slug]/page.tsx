import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { categories } from "@/data/catalog/categories";
import { readCategoryProducts } from "@/data/catalog/read-products";
import ProductCard from "@/components/pages/catalog/product-card";
import CatalogFilters from "@/components/pages/catalog/catalog-filters";
import CategoryPagination from "@/components/pages/catalog/category-pagination";
import { catalogNumber, categoryPageSize, getCategoryPage } from "@/data/catalog/pagination";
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
  const query = await searchParams;
  const title = getCategory(slug).title;
  const heading = (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-border pb-5">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
      <span className="whitespace-nowrap text-sm text-muted-foreground tabular-nums">
        Всего товаров: {catalogNumber.format(products.length)}
      </span>
    </div>
  );
  if (products.length === 0) {
    return <>{heading}<p className="text-muted-foreground">Товары пока не добавлены</p></>;
  }

  const values = readCatalogFilters(query);
  const { options, priceRange } = getCatalogFilterOptions(products);
  const filtered = filterCatalogProducts(products, values);
  const { page, pageCount, offset } = getCategoryPage(query.page, filtered.length);
  const pageProducts = filtered.slice(offset, offset + categoryPageSize);

  return (
    <>
      {heading}
      <div className="grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <CatalogFilters slug={slug} values={values} options={options} priceRange={priceRange} />
        <div id="category-results" className="min-w-0 scroll-mt-24 space-y-4">
          <p role="status" className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-secondary tabular-nums">
            {pageProducts.length
              ? `Показано ${catalogNumber.format(offset + 1)}–${catalogNumber.format(offset + pageProducts.length)} из ${catalogNumber.format(filtered.length)}`
              : "По выбранным фильтрам товаров нет"}
          </p>
          {pageProducts.length > 0 && (
            <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {pageProducts.map((product) => (
                <ProductCard
                  key={product.slug}
                  href={`/catalog/${encodeURIComponent(product.slug)}`}
                  product={{
                    displayName: product.displayName,
                    images: product.images.slice(0, 1),
                    articles: product.articles.slice(0, 1),
                    price: product.price,
                  }}
                />
              ))}
            </div>
          )}
          <CategoryPagination slug={slug} page={page} pageCount={pageCount} query={query} />
        </div>
      </div>
    </>
  );
}

async function CategoryContent({ params, searchParams }: CatalogCategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);

  return (
    <Suspense fallback={
      <>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{category.title}</h1>
        <p role="status" className="text-muted-foreground">Загружаем товары…</p>
      </>
    }>
      <CategoryProducts slug={slug} searchParams={searchParams} />
    </Suspense>
  );
}

export default function CatalogCategoryPage({ params, searchParams }: CatalogCategoryPageProps) {
  return (
    <section className="space-y-4 sm:space-y-6">
      <Link
        href="/catalog"
        className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Назад в каталог
      </Link>
      <Suspense fallback={<p role="status" className="text-muted-foreground">Загружаем раздел…</p>}>
        <CategoryContent params={params} searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
