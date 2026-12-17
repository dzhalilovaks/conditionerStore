"use client";

import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { FileBadge, X } from "lucide-react";
import { homeDealers, type DealerCertificate } from "@/data/home/dealers";

function Certificate({ certificate }: { certificate: DealerCertificate }) {
  if (!certificate.image) {
    return (
      <div className="home-certificate-placeholder" role="img" aria-label={`${certificate.title} — изображение пока отсутствует`}>
        <FileBadge aria-hidden="true" />
      </div>
    );
  }

  return (
    <Dialog.Root>
      <Dialog.Trigger className="home-certificate-trigger" aria-label={`Открыть: ${certificate.title}`}>
        <Image src={certificate.image} alt={certificate.alt} fill sizes="(max-width: 600px) 45vw, 20vw" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="home-certificate-backdrop" />
        <Dialog.Popup className="home-certificate-dialog">
          <Dialog.Title className="home-certificate-dialog-title">{certificate.title}</Dialog.Title>
          <Dialog.Close className="home-certificate-close" aria-label="Закрыть"><X /></Dialog.Close>
          <div className="home-certificate-preview">
            <Image src={certificate.image} alt={certificate.alt} fill sizes="90vw" />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function DealerGallery() {
  return (
    <section className="home-dealers" aria-labelledby="dealers-title">
      <h2 id="dealers-title">{homeDealers.title}</h2>
      <ul className="home-certificate-gallery">
        {homeDealers.certificates.map((certificate) => (
          <li key={certificate.id}><Certificate certificate={certificate} /></li>
        ))}
      </ul>
    </section>
  );
}
