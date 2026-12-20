"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ImageOff } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import type { CatalogCategory } from "@/types/catalog";

export default function CategoryCard({ category }: { category: CatalogCategory }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Link
      href={category.href}
      className="group block h-full rounded-xl focus-visible:outline-2"
    >
      <Card
        className={
          "h-full gap-0 overflow-hidden border border-card-border bg-card py-0 shadow-none ring-0 " +
          "transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none " +
          "group-hover:border-blue-500 group-hover:shadow-md group-hover:shadow-accent-foreground/10 " +
          "group-focus-visible:border-blue-500"
        }
      >
        <div
          className={
            "relative aspect-video " + (imageFailed ? "grid place-items-center bg-blue-50" : "bg-card")
          }
        >
          {imageFailed ? (
            <ImageOff aria-hidden="true" className="size-10 stroke-[1.4] text-ring sm:size-14" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={category.image}
              alt=""
              loading="lazy"
              onError={() => setImageFailed(true)}
              className={
                "absolute inset-0 m-auto size-3/4 object-contain transition-transform duration-300 ease-out " +
                "motion-reduce:transition-none group-hover:-translate-y-1 group-hover:scale-105 " +
                "group-focus-visible:-translate-y-1 group-focus-visible:scale-105 " +
                "motion-reduce:group-hover:transform-none motion-reduce:group-focus-visible:transform-none"
              }
            />
          )}
        </div>

        <CardHeader className="flex min-h-14 items-center justify-between gap-2 border-t border-card-border px-3 py-2 sm:min-h-[68px] sm:gap-3 sm:px-4 sm:py-4">
          <h2 className="min-w-0 line-clamp-2 text-sm leading-snug font-semibold text-heading sm:text-base lg:text-[17px]">
            {category.title}
          </h2>
          <span
            aria-hidden="true"
            className={
              "flex size-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-accent-foreground " +
              "transition-colors duration-200 motion-reduce:transition-none sm:size-9 " +
              "group-hover:bg-blue-400 group-hover:text-primary-foreground " +
              "group-focus-visible:bg-blue-400 group-focus-visible:text-primary-foreground"
            }
          >
            <ArrowRight
              className={
                "size-4 transition-transform duration-200 motion-reduce:transition-none sm:size-5 " +
                "group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
              }
            />
          </span>
        </CardHeader>
      </Card>
    </Link>
  );
}