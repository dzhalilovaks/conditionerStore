"use client";

import { useState } from "react";
import { ArrowRight, ImageOff } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import type { CatalogCategory } from "@/types/catalog";

export default function CategoryCard({ category }: { category: CatalogCategory }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <a className="category-card-link" href={category.href}>
      <Card className="category-card">
        <div className="category-card-image">
          {imageFailed ? (
            <ImageOff aria-hidden="true" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={category.image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
          )}
        </div>
        <CardHeader className="category-card-header">
          <h2 className="category-card-title">{category.title}</h2>
          <span className="category-title-icon" aria-hidden="true">
            <ArrowRight />
          </span>
        </CardHeader>
      </Card>
    </a>
  );
}
