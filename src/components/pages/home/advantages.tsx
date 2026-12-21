import { advantages } from "@/data/home/advantages";
import { Container } from "@/components/layout/container";

export default function HomeAdvantages() {
  return (
    <section aria-labelledby="advantages-title" className="bg-card">
      <Container className="py-8 sm:py-12">
      <h2 id="advantages-title" className="text-2xl font-semibold sm:text-3xl">
        {advantages.title}
      </h2>
      <ul className="mt-6 divide-y divide-border">
        {advantages.items.map(({ id, icon: Icon, title, text }) => (
          <li key={id} className="group flex items-start gap-4 py-4 sm:gap-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-primary transition-colors duration-200 group-hover:bg-brand-highlight motion-reduce:transition-none">
              <Icon aria-hidden="true" className="size-6 transition-transform duration-200 motion-safe:group-hover:scale-110 motion-reduce:transition-none" />
            </span>
            <div>
              <h3 className="text-base leading-snug font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      </Container>
    </section>
  );
}
