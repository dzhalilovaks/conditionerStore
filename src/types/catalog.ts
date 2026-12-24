export type Category = {
  title: string;
  slug: string;
  image: string;
};

export type CatalogCategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<CatalogSearchParams>;
};

export type CatalogProduct = {
  slug: string;
  name: string;
  displayName: string;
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

export type CatalogProductPageProps = {
  params: Promise<{ slug: string }>;
};

export type CatalogProductImageProps = {
  src?: string;
  alt: string;
};

export type ProductCardProps = {
  product: Pick<CatalogProduct, "displayName" | "images" | "articles" | "price">;
  href?: string;
};

export type CategoryProductsProps = {
  slug: string;
  searchParams: Promise<CatalogSearchParams>;
};

export type CatalogSearchParams = Record<string, string | string[] | undefined>;

export type CategoryPaginationProps = {
  slug: string;
  page: number;
  pageCount: number;
  query: CatalogSearchParams;
};

export type CatalogFilterValues = {
  minPrice: number | null;
  maxPrice: number | null;
  equipment: string[];
};

export type CatalogFiltersProps = {
  slug: string;
  values: CatalogFilterValues;
  options: { value: string; count: number }[];
  priceRange: { min: number; max: number } | null;
};
