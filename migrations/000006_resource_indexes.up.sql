-- Composite indexes cover the list queries and their leading foreign keys.
CREATE INDEX orders_user_id_id_idx ON tamagochi.orders (user_id, id DESC);
CREATE INDEX product_images_product_sort_idx ON tamagochi.product_images (product_id, sort_order, id);

-- These foreign keys are not the leading columns of an existing index.
CREATE INDEX order_items_product_id_idx ON tamagochi.order_items (product_id);
CREATE INDEX user_liked_products_product_id_idx ON tamagochi.user_liked_products (product_id);
CREATE INDEX refresh_sessions_user_id_idx ON tamagochi.refresh_sessions (user_id);
