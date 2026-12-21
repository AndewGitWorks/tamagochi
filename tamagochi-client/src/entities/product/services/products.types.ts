export type ProductDTO = {
  id: number;
  title: string;
  price: string;
  seria_title: string;
  bio: string;
  description: string;
  specifications: {
    color?: string;
    recommended_age?: string;
    included_components?: string;
  } | null;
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
  imageUrl: string | null;
  seriesTitle: string;
  bio: string;
  description: string;
  specifications: {
    color: string | null;
    recommendedAge: string | null;
    includedComponents: string | null;
  };
};

export type ProductImageDTO = {
  url: string;
};

export type ProductImagesDTO = ProductImageDTO[];

export type ProductImagesQueryParams = {
  limit: number;
  offset: number;
};
