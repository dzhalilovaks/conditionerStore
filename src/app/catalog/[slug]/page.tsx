import { Suspense } from "react";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Heart, ShoppingCart } from "lucide-react";
import ProductImage from "@/components/pages/product/product-image";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/catalog/categories";
import { catalogNumber } from "@/data/catalog/pagination";
import { readProductBySlug } from "@/data/catalog/read-products";
import { formatProductDescription, getBuyerSpecifications, productDetails } from "@/data/product/product-details";
import type { CatalogProductPageProps } from "@/types/catalog";

async function ProductContent({ params }: CatalogProductPageProps) {
  const { slug } = await params;
  await io();
  const product = await readProductBySlug(slug);
  if (!product) notFound();

  const category = categories.find((entry) => entry.slug === product.categorySlug);
  const description = formatProductDescription(product.descriptionHtml);
  const advantages = description ? [] : product.advantages
    .map(({ name, descriptionHtml }) => ({
      name: name.trim(),
      description: formatProductDescription(descriptionHtml),
    }))
    .filter((advantage) => advantage.name || advantage.description);
  const specifications = description ? [] : getBuyerSpecifications(product);

  return (
    <article className="space-y-6 sm:space-y-8">
      <Link
        href={category ? `/catalog/category/${category.slug}` : "/catalog"}
        className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-2 motion-reduce:transition-none"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {category?.title ?? productDetails.catalog}
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10">
        <ProductImage src={product.images[0]} alt={product.displayName} />

        <div className="min-w-0 space-y-5 lg:py-4">
          <h1 className="text-3xl font-semibold wrap-anywhere text-heading sm:text-4xl">
            {product.displayName}
          </h1>
          {product.articles[0] && (
            <p className="text-sm wrap-anywhere text-muted-foreground">Артикул: {product.articles[0]}</p>
          )}
          <p className="text-2xl font-semibold text-heading tabular-nums">
            {product.price === null
              ? productDetails.noPrice
              : `${productDetails.price}: ${catalogNumber.format(product.price)}`}
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Button disabled size="lg" className="col-span-2 min-h-11">
              {productDetails.buyNow}
            </Button>
            <Button disabled variant="outline" size="lg" className="min-h-11">
              <Heart aria-hidden="true" data-icon="inline-start" />
              {productDetails.favorite}
            </Button>
            <Button disabled variant="outline" size="lg" className="min-h-11">
              <ShoppingCart aria-hidden="true" data-icon="inline-start" />
              {productDetails.cart}
            </Button>
          </div>
        </div>
      </div>

      {(description || advantages.length > 0) && (
        <section aria-labelledby="product-description" className="space-y-4 border-t border-border pt-6 sm:pt-8">
          <h2 id="product-description" className="text-2xl font-semibold text-heading">
            {productDetails.description}
          </h2>
          {description ? (
            <div
              className="max-w-3xl space-y-3 leading-relaxed wrap-anywhere [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          ) : (
            <ul className="max-w-3xl list-disc space-y-4 pl-5 marker:text-primary">
              {advantages.map((advantage, index) => (
                <li key={index} className="space-y-1 pl-1 wrap-anywhere">
                  {advantage.name && <p className="font-semibold text-heading">{advantage.name}</p>}
                  {advantage.description && (
                    <div
                      className="space-y-2 text-sm leading-relaxed text-muted-foreground [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
                      dangerouslySetInnerHTML={{ __html: advantage.description }}
                    />
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {specifications.length > 0 && (
        <section aria-labelledby="product-specifications" className="space-y-4 border-t border-border pt-6 sm:pt-8">
          <h2 id="product-specifications" className="text-2xl font-semibold text-heading">
            {productDetails.specifications}
          </h2>
          <div className="grid items-start gap-x-10 gap-y-6 lg:grid-cols-2">
            {specifications.map((group, index) => (
              <div key={index} className="min-w-0 space-y-2 wrap-anywhere">
                {group.name && <h3 className="font-semibold text-heading">{group.name}</h3>}
                <dl className="divide-y divide-border border-y border-border text-sm">
                  {group.options.map((option, optionIndex) => (
                    <div key={optionIndex} className="grid grid-cols-2 gap-3 py-2.5">
                      <dt className="min-w-0 text-muted-foreground">{option.name}</dt>
                      <dd className="min-w-0 font-medium text-heading">{option.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function CatalogProductPage({ params }: CatalogProductPageProps) {
  return (
    <Suspense fallback={<p role="status" className="text-muted-foreground">{productDetails.loading}</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
