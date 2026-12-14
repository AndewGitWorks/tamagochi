export type Favourite = {
  user_id: number;
  product_id: number;
  created_at: string;
};


export type FavouritesQueryParams = {
  limit: number;
  offset: number;
};
