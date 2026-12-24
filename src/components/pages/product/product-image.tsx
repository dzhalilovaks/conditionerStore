"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { productDetails } from "@/data/product/product-details";
import type { CatalogProductImageProps } from "@/types/catalog";

export default function ProductImage({ src, alt }: CatalogProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  return (
    <div className="relative grid aspect-[4/3] min-w-0 place-items-center overflow-hidden rounded-2xl border border-card-border bg-white">
      {src && /^https?:\/\//i.test(src) && src !== failedSrc ? (
        // The supplier publishes images on several remote hosts.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          fetchPriority="high"
          onError={() => setFailedSrc(src)}
          className="absolute inset-0 size-full object-contain p-6 sm:p-10"
        />
      ) : (
        <div className="grid place-items-center gap-3 p-6 text-center text-sm text-muted-foreground">
          <ImageOff aria-hidden="true" className="size-10" />
          <p>{productDetails.noImage}</p>
        </div>
      )}
    </div>
  );
}
