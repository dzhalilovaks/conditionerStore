export type Category = {
  title: string;
  slug: string;
  image: string;
};

export type CatalogCategoryPageProps = {
  params: Promise<{ slug: string }>;
};
