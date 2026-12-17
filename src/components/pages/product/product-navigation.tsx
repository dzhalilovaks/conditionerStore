import Link from "next/link";

export default function ProductNavigation() {
  return (
    <nav className="product-navigation" aria-label="Навигация по товару">
      <ol>
        <li><Link href="/">Главная</Link></li>
        <li><Link href="/catalog">Каталог</Link></li>
        <li aria-current="page">Карточка товара</li>
      </ol>
    </nav>
  );
}
