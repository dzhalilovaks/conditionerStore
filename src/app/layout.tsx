import "./globals.css";
import Header from "@/components/layout/header";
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
      <body className="min-h-full">
        <Header />
        <main className="page-content">
          <Container className="py-8">
            {children}
          </Container>
        </main>
      </body>
    </html>
  );
}
