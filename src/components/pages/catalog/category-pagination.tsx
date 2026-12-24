import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from "@/components/ui/pagination";
import type { CategoryPaginationProps } from "@/types/catalog";

const linkStyle = "inline-flex min-h-10 min-w-9 items-center justify-center rounded-md border border-border bg-card px-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 motion-reduce:transition-none";

export default function CategoryPagination({ slug, page, pageCount, query }: CategoryPaginationProps) {
  if (pageCount <= 1) return null;

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (key === "page" || value === undefined) continue;
    for (const entry of Array.isArray(value) ? value : [value]) params.append(key, entry);
  }

  function href(number: number) {
    const next = new URLSearchParams(params);
    if (number > 1) next.set("page", String(number));
    const search = next.toString();
    return `/catalog/category/${slug}${search ? `?${search}` : ""}#category-results`;
  }

  const numbers = [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((number) => number >= 1 && number <= pageCount)
    .sort((a, b) => a - b);

  return (
    <Pagination aria-label="Страницы каталога" className="border-t border-border pt-5">
      <PaginationContent className="flex-wrap justify-center gap-1">
        {page > 1 && (
          <PaginationItem>
            <Link href={href(page - 1)} className={linkStyle} aria-label="Предыдущая страница" rel="prev">
              <ChevronLeft aria-hidden="true" className="size-4" /><span className="hidden sm:inline">Назад</span>
            </Link>
          </PaginationItem>
        )}
        {numbers.map((number, index) => (
          <PaginationItem key={number} className="flex items-center gap-1">
            {index > 0 && number - numbers[index - 1] > 1 && <PaginationEllipsis className="w-5" />}
            {number === page ? (
              <span aria-current="page" aria-label={`Страница ${number}`} className="inline-flex min-h-10 min-w-9 items-center justify-center rounded-md bg-primary px-2 text-sm font-semibold text-primary-foreground">{number}</span>
            ) : (
              <Link href={href(number)} className={linkStyle} aria-label={`Страница ${number}`}>{number}</Link>
            )}
          </PaginationItem>
        ))}
        {page < pageCount && (
          <PaginationItem>
            <Link href={href(page + 1)} className={linkStyle} aria-label="Следующая страница" rel="next">
              <span className="hidden sm:inline">Далее</span><ChevronRight aria-hidden="true" className="size-4" />
            </Link>
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
