import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { categories } from "@/data/catalog/categories";
import { homeCatalog } from "@/data/home/catalog";

export default function HomeCategories() {
  return (
    <section aria-labelledby="home-categories-title">
      <Container className="py-9 sm:py-12">
        <h2 id="home-categories-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {homeCatalog.categoriesTitle}
        </h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <li key={category.slug} className="min-w-0">
              <Link href={`/catalog/category/${category.slug}`} className="group block h-full rounded-lg focus-visible:outline-2">
                <Card className="h-full gap-0 rounded-lg border border-border py-0 ring-0 transition-colors group-hover:border-primary group-focus-visible:border-primary motion-reduce:transition-none">
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 180px, (min-width: 640px) 30vw, 46vw"
                      className="object-contain p-4 transition-transform motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2 border-t border-border px-3 py-3">
                    <h3 className="min-w-0 text-sm leading-snug font-semibold wrap-break-word">{category.title}</h3>
                    <ArrowRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
