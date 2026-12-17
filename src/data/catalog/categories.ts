import type { CatalogCategory } from "@/types/catalog";

const catalogUrl = "https://haierproff.ru/catalog/search/cond";
const imageUrl = "/catalog";

export const catalogCategories: CatalogCategory[] = [
  {
    title: "Настенные сплит-системы",
    href: `${catalogUrl}/nastennye-split-sistemy`,
    image: `${imageUrl}/wall-split.png`,
  },
  {
    title: "Полупромышленные сплит-системы",
    href: `${catalogUrl}/polupromyshlennye-split-sistemy`,
    image: `${imageUrl}/semi-industrial-split.png`,
  },
  {
    title: "Мульти-системы",
    href: `${catalogUrl}/multi-sistemy`,
    image: `${imageUrl}/multi-split.png`,
  },
  {
    title: "Мульти-зональные системы MRV",
    href: `${catalogUrl}/multi-zonalnye-sistemy-mrv`,
    image: `${imageUrl}/mrv.png`,
  },
  {
    title: "Чиллеры, фанкойлы",
    href: `${catalogUrl}/chillery-fankojly`,
    image: `${imageUrl}/chiller.png`,
  },
  {
    title: "Тепловые насосы",
    href: `${catalogUrl}/teplovye-nasosy`,
    image: `${imageUrl}/pump_icon.png`,
  },
];
