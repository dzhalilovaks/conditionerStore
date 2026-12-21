import "./globals.css";
import Header from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/container"

export const metadata: Metadata = {
  title: "Магазин кондиционеров",
  description: "Каталог кондиционеров и подбор оборудования для дома и офиса.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ru" className="h-full">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 overflow-x-clip">
          <Container className="py-8">
            {children}
          </Container>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
