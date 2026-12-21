"use client";

import Image from "next/image";
import { FileBadge, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { dealers } from "@/data/home/dealers";
import type { Certificate } from "@/types/home";

function CertificatePreview({ certificate }: { certificate: Certificate }) {
  if (!certificate.image) {
    return (
      <div
        role="img"
        aria-label={`${certificate.title} — изображение пока отсутствует`}
        className="group flex aspect-[3/4] items-center justify-center rounded-xl border border-dashed border-brand-highlight bg-brand-light transition-colors duration-200 hover:bg-brand-highlight motion-reduce:transition-none"
      >
        <FileBadge aria-hidden="true" className="size-10 text-primary transition-transform duration-200 motion-safe:group-hover:scale-110 motion-reduce:transition-none" />
      </div>
    );
  }

  return (
    <Dialog>
      <DialogTrigger
        aria-label={`Открыть: ${certificate.title}`}
        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl border border-card-border bg-card transition-colors duration-200 hover:border-primary focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none"
      >
        <Image
          src={certificate.image}
          alt={certificate.alt}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
          className="object-contain p-2 transition-transform duration-200 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105 motion-reduce:transition-none"
        />
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="w-[min(90vw,56rem)] max-w-none gap-3 p-4 sm:max-w-none">
        <DialogTitle className="pr-10">{certificate.title}</DialogTitle>
        <DialogClose
          render={<Button variant="ghost" size="icon-sm" className="absolute top-3 right-3" aria-label="Закрыть" />}
        >
          <X aria-hidden="true" />
        </DialogClose>
        <div className="relative h-[70vh]">
          <Image src={certificate.image} alt={certificate.alt} fill sizes="90vw" className="object-contain" />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function DealerGallery() {
  return (
    <section aria-labelledby="dealers-title" className="bg-section">
      <Container className="py-8 sm:py-12">
      <h2 id="dealers-title" className="text-2xl font-semibold sm:text-3xl">
        {dealers.title}
      </h2>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
        {dealers.certificates.map((certificate) => (
          <li key={certificate.id} className="rounded-2xl border border-card-border bg-card p-3 sm:p-4">
            <CertificatePreview certificate={certificate} />
            <p className="mt-3 text-center text-sm font-medium text-heading">{certificate.title}</p>
          </li>
        ))}
      </ul>
      </Container>
    </section>
  );
}
