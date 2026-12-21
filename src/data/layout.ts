import type { Link, IconLink } from "@/types/link";
import { Heart, ShoppingCart, UserRound } from "lucide-react";

export const links: Link[] = [
  { src: "/", alt: "Главная" },
  { src: "/catalog", alt: "Каталог" },
  { src: "/services", alt: "Услуги" },
  { src: "/contacts", alt: "Контакты" },
];

export const iconLinks: IconLink[] = [
  { src: "/favorites", alt: "Избранное", icon: Heart },
  { src: "/cart", alt: "Корзина", icon: ShoppingCart },
  { src: "/account", alt: "Аккаунт", icon: UserRound },
];

export const phone: Link = {
  src: "tel:+78005553535",
  alt: "+7 (800) 555-35-35",
};

export const logo: Link = {
  src: "/ILMATE-color.svg",
  alt: "ILMATE",
};

export const slogan: String = "Климат с точностью до градуса";
