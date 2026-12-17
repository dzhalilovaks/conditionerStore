"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, Menu, ShoppingCart, X } from "lucide-react";
import NavigationSearch from "@/components/navigation-search";
import { contactPhone, contactPhoneHref } from "@/data/contacts/site-contact";

const pages = [
  { href: "/catalog", label: "Каталог" },
  { href: "/services", label: "Услуги" },
  { href: "/contacts", label: "Контакты" },
];

function CatalogIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {[3, 10, 17].flatMap((y) =>
        [3, 10, 17].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" />),
      )}
    </svg>
  );
}

function ContactPhone({ className }: { className: string }) {
  const content = contactPhone ?? "+7 (___) ___-__-__";
  return contactPhoneHref ? (
    <a className={className} href={contactPhoneHref}>{content}</a>
  ) : (
    <span className={className}>{content}</span>
  );
}

export default function SiteNavigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1151px)");
    function handleDesktopChange() {
      if (desktop.matches) setMenuOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleDesktopChange);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleDesktopChange);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="site-header-inner">
        <Link href="/" className="site-logo" aria-label="ILMATE — главная" onClick={() => setMenuOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ILMATE-color.svg" alt="ILMATE" width="240" height="68" />
        </Link>

        <nav id="site-navigation" className="site-nav" data-open={menuOpen} aria-label="Основная навигация">
          <div className="site-nav-items">
            {pages.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={href === "/catalog" ? "site-nav-catalog" : "site-nav-link"}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {href === "/catalog" && <CatalogIcon />}
                {label}
              </Link>
            ))}
            <NavigationSearch />
            <ContactPhone className="site-phone site-phone-mobile" />
          </div>
        </nav>

        <div className="site-header-actions">
          <ContactPhone className="site-phone site-phone-desktop" />
          <Link
            href="/favorites"
            className="site-icon-link"
            aria-label="Избранное"
            aria-current={pathname === "/favorites" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <Heart aria-hidden="true" />
          </Link>
          <Link
            href="/cart"
            className="site-icon-link"
            aria-label="Корзина"
            aria-current={pathname === "/cart" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <ShoppingCart aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="site-menu-toggle"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
