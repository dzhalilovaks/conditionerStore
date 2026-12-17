import type { Metadata } from "next";
import ProductNavigation from "@/components/pages/product/product-navigation";

export const metadata: Metadata = { title: "Карточка товара | ILMATE" };

export default function ProductPage() {
  return (
    <>
      <ProductNavigation />
      <h1>Карточка товара</h1>
    </>
  );
}
