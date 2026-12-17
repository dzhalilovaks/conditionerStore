import "./globals.css";
import SiteNavigation from "@/components/site-navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Магазин кондиционеров",
  description: "Каталог кондиционеров и подбор оборудования для дома и офиса.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-full">
        <SiteNavigation />
        <main className="page-content">{children}</main>
      </body>
    </html>
  );
}
