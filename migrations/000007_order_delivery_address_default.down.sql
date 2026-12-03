ALTER TABLE tamagochi.orders
    ALTER COLUMN delivery_address DROP NOT NULL,
    ALTER COLUMN delivery_address DROP DEFAULT;
