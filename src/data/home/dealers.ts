export type DealerCertificate = {
  id: string;
  title: string;
  image: string;
  alt: string;
};

export const homeDealers = {
  title: "Официальные дилеры",
  certificates: [
    { id: "certificate-1", title: "Сертификат 1", image: "", alt: "Дилерский сертификат 1" },
    { id: "certificate-2", title: "Сертификат 2", image: "", alt: "Дилерский сертификат 2" },
    { id: "certificate-3", title: "Сертификат 3", image: "", alt: "Дилерский сертификат 3" },
    { id: "certificate-4", title: "Сертификат 4", image: "", alt: "Дилерский сертификат 4" },
    { id: "certificate-5", title: "Сертификат 5", image: "", alt: "Дилерский сертификат 5" },
  ] satisfies DealerCertificate[],
};
