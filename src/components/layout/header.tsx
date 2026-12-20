import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Logo from "@/components/layout/logo";
import Navigation from "@/components/layout/navigation";
import { header, phone } from "@/data/layout/header";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-card-border bg-card">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:gap-8">
        <Logo />
        <Navigation />

        <div className="ml-auto flex items-center gap-1 sm:gap-2 lg:ml-0">
          <a
            href={phone.src}
            className="mr-2 hidden items-center gap-2 rounded-md text-sm font-semibold whitespace-nowrap text-heading focus-visible:outline-2 sm:inline-flex"
          >
            <Phone aria-hidden="true" className="size-4 text-icon" />
            {phone.alt}
          </a>

          {header.map(({ src, alt, icon: Icon }) => (
            <Link
              key={src}
              href={src}
              aria-label={alt}
              className={buttonVariants({ variant: "ghost", size: "icon" })}
            >
              <Icon aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}