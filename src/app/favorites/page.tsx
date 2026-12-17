import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Избранное | ILMATE" };

export default function FavoritesPage() {
  return (
    <>
      <h1>Избранное</h1>
      <p className="cart-empty-text">В избранном пока пусто.</p>
      <Link href="/catalog" className="cart-catalog-link">Перейти в каталог</Link>
    </>
  );
}
