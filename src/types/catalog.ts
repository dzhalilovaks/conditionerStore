export type Category = {
  title: string;
  slug: string;
  image: string;
};

export type CatalogCategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export type CatalogProduct = {
  slug: string;
  name: string;
  categorySlug: string;
  sourceCategory: string;
  sourceUrl: string | null;
  price: number | null;
  articles: string[];
  images: string[];
  descriptionHtml: string | null;
  advantages: { name: string; image: string | null; descriptionHtml: string | null }[];
  specifications: { name: string; options: { name: string; value: string }[] }[];
  documents: { name: string; url: string }[];
};

export type ProductCardProps = {
  product: CatalogProduct;
  href?: string;
};
