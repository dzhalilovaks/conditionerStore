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
] as const;

const navigationLinkBase =
  "inline-flex items-center justify-center gap-[7px] whitespace-nowrap rounded-lg px-2.5 py-2 text-sm text-text no-underline transition-colors duration-150 hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-[1150px]:justify-start max-[1150px]:px-3 max-[1150px]:py-2.5 max-[1150px]:bg-transparent max-[1150px]:font-medium max-[1150px]:hover:bg-section";

function CatalogIcon() {
  return (
    <svg
      className="size-[18px] shrink-0 max-[1150px]:hidden"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      {[3, 10, 17].flatMap((y) =>
        [3, 10, 17].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" />
        )),
      )}
    </svg>
  );
}

function ContactPhone({ className }: { className: string }) {
  const content = contactPhone ?? "+7 (___) ___-__-__";

  return contactPhoneHref ? (
    <a className={className} href={contactPhoneHref}>
      {content}
    </a>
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
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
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
    <header className="border-b border-card-border bg-card" ref={headerRef}>
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-6 py-2.5 max-[1150px]:grid-cols-[minmax(0,1fr)_auto] max-[1150px]:gap-y-0 max-[600px]:gap-x-3 max-[600px]:px-4 max-[600px]:py-3">
        <Link
          href="/"
          className="inline-flex shrink-0 justify-self-start focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
          aria-label="ILMATE — главная"
          onClick={() => setMenuOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ILMATE-color.svg"
            alt="ILMATE"
            width="240"
            height="68"
            className="h-auto w-[120px]"
          />
        </Link>

        <nav
          id="site-navigation"
          aria-label="Основная навигация"
          className={`flex items-center justify-center max-[1150px]:col-span-full max-[1150px]:grid max-[1150px]:grid-cols-[minmax(0,1fr)] max-[1150px]:transition-[grid-template-rows,margin,opacity,transform,visibility] max-[1150px]:duration-300 max-[1150px]:ease-in-out ${
            menuOpen
              ? "max-[1150px]:visible max-[1150px]:pointer-events-auto max-[1150px]:mt-2 max-[1150px]:grid-rows-[1fr] max-[1150px]:translate-y-0 max-[1150px]:opacity-100"
              : "max-[1150px]:invisible max-[1150px]:pointer-events-none max-[1150px]:mt-0 max-[1150px]:grid-rows-[0fr] max-[1150px]:-translate-y-2 max-[1150px]:opacity-0"
          }`}
        >
          <div className="flex items-center gap-1 max-[1150px]:min-h-0 max-[1150px]:w-full max-[1150px]:flex-col max-[1150px]:items-stretch max-[1150px]:gap-1 max-[1150px]:overflow-hidden">
            {pages.map(({ href, label }) => {
              const isCatalog = href === "/catalog";

              return (
                <Link
                  key={href}
                  href={href}
                  className={`${navigationLinkBase} ${
                    isCatalog
                      ? "bg-catalog font-semibold text-primary-foreground hover:bg-blue-500 max-[1150px]:bg-transparent max-[1150px]:text-text max-[1150px]:hover:bg-section"
                      : ""
                  }`}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {isCatalog && <CatalogIcon />}
                  {label}
                </Link>
              );
            })}

            <NavigationSearch />

            <ContactPhone
              className="hidden w-full justify-start rounded-lg px-3 py-2.5 text-sm font-medium text-secondary hover:bg-section focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-[600px]:inline-flex"
            />
          </div>
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <ContactPhone
            className="whitespace-nowrap text-sm font-semibold text-secondary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring max-[600px]:hidden"
          />

          <Link
            href="/favorites"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-card text-heading transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Избранное"
            aria-current={pathname === "/favorites" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <Heart aria-hidden="true" className="size-[19px]" />
          </Link>

          <Link
            href="/cart"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-card text-heading transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Корзина"
            aria-current={pathname === "/cart" ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <ShoppingCart aria-hidden="true" className="size-[19px]" />
          </Link>

          <button
            type="button"
            className="hidden size-9 shrink-0 items-center justify-center rounded-lg bg-card text-heading transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-[1150px]:inline-flex"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-[19px]" />
            ) : (
              <Menu aria-hidden="true" className="size-[19px]" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
