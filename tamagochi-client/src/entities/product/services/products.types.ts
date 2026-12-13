export type ProductDTO = {
  id: number;
  title: string;
  price: string;
  seria_title: string;
  bio: string;
  description: string;
  specifications: {
    color: string;
  };
};

export type ProductsResponseDTO = ProductDTO[];

export type ProductsQueryParams = {
  limit: number;
  offset: number;
};
