CREATE TABLE IF NOT EXISTS shop_orders (
 id UUID PRIMARY KEY,
 request_key UUID UNIQUE NOT NULL,
 access_hash TEXT NOT NULL,
 request_hash TEXT NOT NULL,
 provider_id TEXT UNIQUE,
 payment_id TEXT UNIQUE,
 amount INTEGER NOT NULL CHECK(amount > 0),
 snapshot JSONB NOT NULL,
 customer JSONB NOT NULL,
 status TEXT NOT NULL DEFAULT 'creating' CHECK(status IN ('creating','pending','paid','refunded')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 paid_at TIMESTAMPTZ,
 fulfilment_status TEXT NOT NULL DEFAULT 'unfulfilled'
);
CREATE INDEX IF NOT EXISTS shop_orders_created_at_idx ON shop_orders(created_at);
CREATE TABLE IF NOT EXISTS shop_rate_limits (key TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires_at TIMESTAMPTZ NOT NULL);
ALTER TABLE shop_orders ADD COLUMN IF NOT EXISTS tracking_url TEXT;
