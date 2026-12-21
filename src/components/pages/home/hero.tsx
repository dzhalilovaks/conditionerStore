import Link from "next/link";
import { ArrowRight, Wind } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { homeHero } from "@/data/home/hero";

export default function HomeHeroSection() {
  return (
    <section className="overflow-hidden bg-brand-light" aria-labelledby="hero-title">
      <Container className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:py-20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-primary">{homeHero.eyebrow}</p>
          <h1 id="hero-title" className="mt-3 max-w-3xl text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            {homeHero.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">{homeHero.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/catalog" className={buttonVariants({ size: "lg", className: "h-11 gap-2 px-5 text-primary-foreground motion-reduce:transition-none" })}>
              {homeHero.catalogLabel}<ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/contacts" className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 border-border bg-card px-5 text-heading hover:bg-section motion-reduce:transition-none" })}>
              {homeHero.contactsLabel}
            </Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative hidden aspect-[5/3] items-center justify-center overflow-hidden rounded-[2rem] bg-brand-highlight lg:flex">
          <div className="absolute size-[85%] rounded-full border border-primary/15" />
          <div className="absolute size-[65%] rounded-full border border-primary/20" />
          <div className="absolute size-[45%] rounded-full border border-primary/25" />
          <Wind className="relative size-16 stroke-[1.4] text-primary" />
        </div>
      </Container>
    </section>
  );
}
