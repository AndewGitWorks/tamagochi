-- Pending carts have no delivery address yet; the Go model represents that as
-- an empty string, not NULL. Preserve checkout addresses while fixing old carts.
UPDATE tamagochi.orders SET delivery_address = '' WHERE delivery_address IS NULL;

ALTER TABLE tamagochi.orders
    ALTER COLUMN delivery_address SET DEFAULT '',
    ALTER COLUMN delivery_address SET NOT NULL;
