import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { homeHero, homeHeroImage } from "@/data/home/hero";

export default function HomeHeroSection() {
  return (
    <section aria-labelledby="hero-title">
      <Container>
        <div className="grid overflow-hidden rounded-lg border border-border bg-section md:grid-cols-[5fr_6fr]">
          <div className="self-center px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
            <p className="text-sm font-semibold tracking-wide text-primary">{homeHero.eyebrow}</p>
            <h1 id="hero-title" className="mt-3 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl xl:text-5xl">
              {homeHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">{homeHero.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/catalog" className={buttonVariants({ size: "lg", className: "h-11 gap-2 px-5 text-primary-foreground motion-reduce:transition-none" })}>
                {homeHero.catalogLabel}<ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/contacts" className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-secondary underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2">
                {homeHero.contactsLabel}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] md:aspect-auto">
            <Image
              src={homeHeroImage.src}
              alt={homeHeroImage.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 664px, (min-width: 768px) 55vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
