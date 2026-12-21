import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/data/catalog/categories";
import type { CatalogCategoryPageProps } from "@/types/catalog";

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

export default async function CatalogCategoryPage({ params }: CatalogCategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);

  return (
    <section className="space-y-4 sm:space-y-6">
      <Link
        href="/catalog"
        className={buttonVariants({ variant: "outline", size: "lg", className: "motion-reduce:transition-none" })}
      >
        <ArrowLeft aria-hidden="true" />
        Назад в каталог
      </Link>
      <h1 className="text-2xl sm:text-3xl">{category.title}</h1>
      <p className="text-muted-foreground">Товары пока не добавлены</p>
    </section>
  );
}
