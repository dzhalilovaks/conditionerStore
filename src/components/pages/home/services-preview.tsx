import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { servicesPreview } from "@/data/home/services";

export default function HomeServicesPreview() {
  return (
    <section aria-labelledby="services-preview-title" className="bg-background">
      <Container className="py-8 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="services-preview-title" className="text-2xl font-semibold sm:text-3xl">{servicesPreview.title}</h2>
          <Link href="/services" className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-primary transition-colors hover:underline motion-reduce:transition-none">
            {servicesPreview.linkLabel}<ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {servicesPreview.items.map(({ id, icon: Icon, title, description }) => (
            <li key={id} className="group rounded-2xl border border-card-border bg-card p-5 transition-colors duration-200 hover:border-primary/40 motion-reduce:transition-none sm:p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-primary transition-colors duration-200 group-hover:bg-brand-highlight motion-reduce:transition-none">
                <Icon aria-hidden="true" className="size-6 transition-transform duration-200 motion-safe:group-hover:scale-110 motion-reduce:transition-none" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
