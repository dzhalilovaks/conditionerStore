import Link from "next/link";
import { Container } from "@/components/layout/container";
import { logo, slogan, phone, links } from "@/data/layout";

export function SiteFooter() {

  return (
    <footer className="mt-16 border-t border-border bg-muted/40">
      <Container className="grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{logo.alt}</p>
          <p className="mt-2 text-sm text-muted-foreground">{slogan}</p>
        </div>

        <nav aria-label="Навигация в подвале">
          <ul className="space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.src}>
                <Link
                  href={link.src}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.alt}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm text-muted-foreground">
          <p>{phone.alt}</p>
        </div>
      </Container>

      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {logo.alt}
      </div>
    </footer>
  );
}