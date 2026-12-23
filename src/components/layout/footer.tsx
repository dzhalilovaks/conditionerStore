import Link from "next/link";
import { cacheLife } from "next/cache";
import { Container } from "@/components/layout/container";
import { logo, slogan, phone, links } from "@/data/layout";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="mt-16 border-t border-secondary bg-dark text-card">
      <Container className="grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-semibold text-card">{logo.alt}</p>
          <p className="mt-2 text-sm text-brand-highlight">{slogan}</p>
        </div>

        <nav aria-label="Навигация в подвале">
          <ul className="space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.src}>
                <Link
                  href={link.src}
                  className="rounded-sm text-brand-highlight transition-colors duration-200 hover:text-card hover:underline focus-visible:outline-2 focus-visible:outline-brand-highlight motion-reduce:transition-none"
                >
                  {link.alt}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm font-semibold text-brand-highlight">
          <a
            href={phone.src}
            className="rounded-md transition-colors duration-200 hover:text-card hover:underline focus-visible:outline-2 focus-visible:outline-brand-highlight motion-reduce:transition-none"
          >
            {phone.alt}
          </a>
        </div>
      </Container>

      <div className="border-t border-secondary py-4 text-center text-xs text-brand-highlight">
        © {year} {logo.alt}
      </div>
    </footer>
  );
}
