import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Корзина | ILMATE" };

export default function CartPage() {
  return (
    <>
      <h1>Корзина</h1>
      <p className="cart-empty-text">В корзине пока пусто.</p>
      <Link href="/catalog" className="cart-catalog-link">Перейти в каталог</Link>
    </>
  );
}
