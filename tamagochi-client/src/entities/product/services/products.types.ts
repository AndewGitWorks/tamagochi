export type ProductDTO = {
  id: number;
  title: string;
  price: string;
  seria_title: string;
  bio: string;
  description: string;
  specifications: { color?: string } | null;
};

export type ProductsResponseDTO = ProductDTO[];

export type ProductsQueryParams = {
  limit: number;
  offset: number;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  seriesTitle: string;
  bio: string;
  description: string;
  specifications: {
    color: string | null;
  };
};
