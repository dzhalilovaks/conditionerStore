import Image from "next/image";
import Link from "next/link";
import { logo } from "@/data/layout/header";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${logo.alt} — главная`}
      className="shrink-0 rounded-md focus-visible:outline-2"
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={240}
        height={68}
        priority
        className="h-auto w-28 sm:w-30"
      />
    </Link>
  );
}