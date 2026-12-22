"use client";

import { useState } from "react";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProductCardProps } from "@/types/catalog";

const priceFormatter = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
});

export default function ProductCard({ product, href }: ProductCardProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const image = product.images[0];
  const showImage = Boolean(image && image !== failedImage);

  const content = (
    <Card className="h-full gap-0 overflow-hidden border border-card-border bg-card py-0 shadow-none ring-0 transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none group-hover:border-blue-500 group-hover:shadow-md group-hover:shadow-heading/10 group-focus-visible:border-blue-500">
      <div className="relative grid aspect-[4/3] place-items-center bg-white p-5">
        {showImage ? (
          // Images come from the Haier feed and have unconfigured remote hosts.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            onError={() => setFailedImage(image)}
            className="size-full object-contain transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:group-hover:transform-none motion-reduce:group-focus-visible:transform-none"
          />
        ) : (
          <ImageOff aria-hidden="true" className="size-12 text-muted-foreground" />
        )}
      </div>
      <CardHeader className="border-t border-card-border pt-4">
        <CardTitle className="line-clamp-2 min-h-[3rem] text-base font-semibold text-heading">
          {product.name}
        </CardTitle>
        {product.articles[0] && (
          <p className="text-xs text-muted-foreground">Артикул: {product.articles[0]}</p>
        )}
      </CardHeader>
      <CardContent className="mt-auto pb-4 pt-3">
        <p className="text-lg font-semibold text-heading">
          {product.price === null ? "Цена по запросу" : `Цена: ${priceFormatter.format(product.price)}`}
        </p>
      </CardContent>
    </Card>
  );

  if (!href) return content;

  return (
    <Link href={href} className="group block h-full rounded-xl focus-visible:outline-2">
      {content}
    </Link>
  );
}
