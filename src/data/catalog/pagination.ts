export const categoryPageSize = 40;
export const catalogNumber = new Intl.NumberFormat("ru-RU");

export function getCategoryPage(value: string | string[] | undefined, total: number) {
  const pageCount = Math.max(1, Math.ceil(total / categoryPageSize));
  const rawPage = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : 1;
  const page = Math.max(1, Math.min(rawPage, pageCount));
  return { page, pageCount, offset: (page - 1) * categoryPageSize };
}
