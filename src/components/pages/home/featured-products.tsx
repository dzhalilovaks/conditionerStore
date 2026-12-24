import Link from "next/link";
import { io } from "next/cache";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import ProductCard from "@/components/pages/catalog/product-card";
import { categories } from "@/data/catalog/categories";
import { readCategoryProducts } from "@/data/catalog/read-products";
import { homeCatalog } from "@/data/home/catalog";

export default async function FeaturedProducts() {
  await io();
  const groups = await Promise.all(categories.map(({ slug }) => readCategoryProducts(slug)));
  const products = groups.flatMap((group) => group.slice(0, 1)).slice(0, 4);

  return (
    <section aria-labelledby="home-products-title" className="bg-section">
      <Container className="py-8 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="home-products-title" className="text-2xl font-semibold sm:text-3xl">{homeCatalog.productsTitle}</h2>
          <Link href="/catalog" className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary hover:underline">
            {homeCatalog.catalogLink}<ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {products.length ? (
          <div className="mt-6 grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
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
        ) : <p className="mt-6 text-muted-foreground">{homeCatalog.emptyProducts}</p>}
      </Container>
    </section>
  );
}
