import type { Category } from "@/types/catalog";

const imageUrl = "/catalog";

export const categories: Category[] = [
  {
    title: "Настенные сплит-системы",
    slug: "nastennye-split-sistemy",
    image: `${imageUrl}/wall-split.png`,
  },
  {
    title: "Полупромышленные сплит-системы",
    slug: "polupromyshlennye-split-sistemy",
    image: `${imageUrl}/semi-industrial-split.png`,
  },
  {
    title: "Мульти-системы",
    slug: "multi-sistemy",
    image: `${imageUrl}/multi-split.png`,
  },
  {
    title: "Мульти-зональные системы MRV",
    slug: "multi-zonalnye-sistemy-mrv",
    image: `${imageUrl}/mrv.png`,
  },
  {
    title: "Чиллеры, фанкойлы",
    slug: "chillery-fankojly",
    image: `${imageUrl}/chiller.png`,
  },
  {
    title: "Тепловые насосы",
    slug: "teplovye-nasosy",
    image: `${imageUrl}/pump_icon.png`,
  },
];
