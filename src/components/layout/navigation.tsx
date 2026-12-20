"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutGrid, Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation, phone } from "@/data/layout/header";

type NavListProps = {
  orientation: "horizontal" | "vertical";
  onNavigate?: () => void;
};

const CATALOG_HREF = "/catalog";

function NavList({ orientation, onNavigate }: NavListProps) {
  const vertical = orientation === "vertical";
  const size = vertical ? "px-3 py-3 text-base" : "px-3 py-2 text-sm";

  return (
    <ul className={vertical ? "flex flex-col gap-1" : "flex items-center gap-1"}>
      {navigation.map(({ src, alt }) => {
        const isCatalog = src === CATALOG_HREF;
        return (
          <li key={src}>
            <Link
              href={src}
              onClick={onNavigate}
              className={
                "flex items-center gap-2 rounded-lg whitespace-nowrap transition-colors focus-visible:outline-2 " +
                size +
                (isCatalog
                  ? " bg-catalog font-semibold text-primary-foreground hover:bg-blue-500"
                  : " font-medium text-text hover:bg-section")
              }
            >
              {isCatalog && <LayoutGrid aria-hidden="true" className="size-4.5" />}
              {alt}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function SiteNavigation() {
  const [open, setOpen] = useState(false);

  // Закрываем меню, если окно расширили до десктопной шапки
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <nav aria-label="Основная навигация" className="hidden flex-1 justify-center lg:flex">
        <NavList orientation="horizontal" />
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Открыть меню"
              className="order-last lg:hidden"
            />
          }
        >
          <Menu aria-hidden="true" />
        </SheetTrigger>
        <SheetContent side="right" className="gap-0 bg-card">
          <SheetHeader className="border-b border-card-border">
            <SheetTitle>Меню</SheetTitle>
            <SheetDescription className="sr-only">Навигация по сайту</SheetDescription>
          </SheetHeader>
          <nav aria-label="Основная навигация" className="flex-1 overflow-y-auto p-3">
            <NavList orientation="vertical" onNavigate={() => setOpen(false)} />
          </nav>
          <div className="border-t border-card-border p-4">
            <a
              href={phone.src}
              className="inline-flex items-center gap-2 rounded-md text-base font-semibold whitespace-nowrap text-heading focus-visible:outline-2"
            >
              <Phone aria-hidden="true" className="size-4 text-icon" />
              {phone.alt}
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}