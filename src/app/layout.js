import "./globals.css";

export const metadata = {
  title: "Магазин кондиционеров",
  description: "Каталог кондиционеров и подбор оборудования для дома и офиса.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
