import type { CatalogProduct } from "@/types/catalog";

export const productDetails = {
  catalog: "Каталог",
  loading: "Загружаем товар…",
  noImage: "Фото пока недоступно",
  price: "Цена",
  noPrice: "Цена по запросу",
  description: "Описание",
  specifications: "Характеристики",
  favorite: "В избранное",
  cart: "В корзину",
  buyNow: "Оформить сейчас",
};

const commonSpecificationNames = [
  /^(?:охлаждение|нагрев|обогрев)\s+(?:\(к?вт\)|к?вт\.?)$/iu,
  /^(?:охлаждение|нагрев)\s*\((?:[сc]\s*°|°\s*[сc])\)/iu,
  /^(?:гарантированный диапазон|диапазон) рабочих температур|^рабочие температуры/iu,
  /^(?:номинальная )?потребляемая мощность/iu,
  /^класс (?:энергоэффективности|энергетической эффективности|эффективности)/iu,
  /^(?:энергоэффективность |энергетическая эффективность )?(?:eer|seer|cop|scop)\//iu,
  /^уровень (?:звукового давления|шума)/iu,
  /^габаритные размеры без упаковки|^размеры \(/iu,
  /^электропитание(?:\s*\(|$)/iu,
];

const roomEquipmentNames = [
  /^рекомендованная площадь/iu,
  /^(?:не)?инверторный компрессор$|^тип компрессора$/iu,
];

const systemConnectionNames = [
  /^максимальное количество внутренних блоков$/iu,
  /^максимальная (?:суммарная )?длина (?:трубы|трубопровода|трубопроводов)(?:\s|$)/iu,
  /^максимальная длина\s*\/\s*перепад высот|^максимальный перепад высот/iu,
];

const ductEquipmentNames = [/^(?:внешнее )?статическое давление/iu];

const categorySpecificationNames = new Map([
  ["nastennye-split-sistemy", roomEquipmentNames],
  ["multi-sistemy", [...roomEquipmentNames, ...systemConnectionNames, ...ductEquipmentNames]],
  ["polupromyshlennye-split-sistemy", [...roomEquipmentNames, ...systemConnectionNames, ...ductEquipmentNames]],
  ["multi-zonalnye-sistemy-mrv", [...systemConnectionNames, ...ductEquipmentNames, /^производительность \(hp\)$/iu]],
  ["chillery-fankojly", [
    /^(?:охлаждение|нагрев|теплопроизводительность)\s*\((?:макс|сред|мин)\. ск\.\)\s*вт/iu,
    /^расход воды|^тип (?:компрессора|водяного теплообменника)/iu,
  ]],
  ["teplovye-nasosy", [
    /^(?:тепло|холодо)производительность\s*\(/iu,
    /^(?:eer|cop),/iu,
    /^температура воды на выходе|^расход жидкости/iu,
  ]],
]);

export function getBuyerSpecifications({ categorySlug, specifications }: CatalogProduct) {
  const allowedNames = [...commonSpecificationNames, ...(categorySpecificationNames.get(categorySlug) ?? [])];

  return specifications.map(({ name, options }) => ({
    name: name.trim(),
    options: options
      .map((option) => ({ ...option, name: option.name.trim().replace(/&deg;/gi, "°") }))
      .filter((option) => option.value.trim() && allowedNames.some((pattern) => pattern.test(option.name))),
  })).filter((group) => group.options.length > 0);
}

const descriptionTags = new Set(["p", "ul", "ol", "li", "strong", "em", "br"]);

export function formatProductDescription(description: string | null) {
  if (!description) return "";

  // Keep the feed's text and formatting, emitting only known tags without attributes.
  const formatted = description.replace(
    /<!--[\s\S]*?-->|<(\/?)([a-z][\w-]*)(?=[\s/>])(?:"[^"]*"|'[^']*'|[^'"<>])*>|</gi,
    (tag: string, closing?: string, name?: string) => {
      if (tag === "<") return "&lt;";
      const element = name?.toLowerCase();
      if (!element || !descriptionTags.has(element)) return "";
      if (element === "br") return "<br>";
      return `<${closing ? "/" : ""}${element}>`;
    },
  );

  return formatted.replace(/<[^>]+>|&nbsp;|&#160;|&#xa0;/gi, "").trim() ? formatted : "";
}
