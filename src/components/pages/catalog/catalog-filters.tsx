import Form from "next/form";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button, buttonVariants } from "@/components/ui/button";
import type { CatalogFiltersProps } from "@/types/catalog";

export default function CatalogFilters({ slug, values, options, priceRange }: CatalogFiltersProps) {
  const href = `/catalog/category/${slug}`;
  return (
    <aside aria-label="Фильтры товаров" className="self-start rounded-xl border border-card-border bg-card p-4 lg:sticky lg:top-4">
      <Form key={JSON.stringify(values)} action={href} className="space-y-6">
        <fieldset className="space-y-3" disabled={!priceRange}>
          <legend className="mb-3 font-semibold text-heading">Цена</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-sm">
              <span>От</span>
              <Input name="minPrice" type="number" min="0" step="any" defaultValue={values.minPrice ?? ""} placeholder={priceRange?.min.toString()} className="border-border bg-card text-heading enabled:hover:border-muted-foreground/50 enabled:hover:bg-background focus-visible:border-muted-foreground/50 focus-visible:ring-1 focus-visible:ring-muted-foreground/10 disabled:bg-section disabled:opacity-100 dark:bg-card dark:enabled:hover:bg-background dark:disabled:bg-section motion-reduce:transition-none" />
            </label>
            <label className="space-y-1 text-sm">
              <span>До</span>
              <Input name="maxPrice" type="number" min={values.minPrice ?? 0} step="any" defaultValue={values.maxPrice ?? ""} placeholder={priceRange?.max.toString()} className="border-border bg-card text-heading enabled:hover:border-muted-foreground/50 enabled:hover:bg-background focus-visible:border-muted-foreground/50 focus-visible:ring-1 focus-visible:ring-muted-foreground/10 disabled:bg-section disabled:opacity-100 dark:bg-card dark:enabled:hover:bg-background dark:disabled:bg-section motion-reduce:transition-none" />
            </label>
          </div>
        </fieldset>
        {!priceRange && <p className="text-sm text-muted-foreground">Цены в разделе указаны по запросу</p>}
        <fieldset className="space-y-3">
          <legend className="mb-3 font-semibold text-heading">Тип оборудования</legend>
          {options.map(({ value, count }) => (
            <label key={value} className="flex cursor-pointer items-start gap-2 text-sm">
              <Checkbox name="equipment" value={value} defaultChecked={values.equipment.includes(value)} className="mt-0.5 border-border bg-card hover:border-muted-foreground hover:bg-background focus-visible:border-muted-foreground focus-visible:ring-muted-foreground/20 data-checked:border-secondary data-checked:bg-secondary data-checked:text-white data-checked:hover:bg-heading dark:bg-card dark:hover:bg-background dark:data-checked:bg-secondary dark:data-checked:hover:bg-heading motion-reduce:transition-none" />
              <span className="min-w-0 flex-1 break-words">{value}</span>
              <span className="text-muted-foreground">{count}</span>
            </label>
          ))}
        </fieldset>
        <div className="flex flex-wrap gap-2">
          <Button type="submit" className="motion-reduce:transition-none">Применить</Button>
          <Link href={href} className={buttonVariants({ variant: "outline", className: "motion-reduce:transition-none" })}>Сбросить</Link>
        </div>
      </Form>
    </aside>
  );
}
