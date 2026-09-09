import { Pool } from "pg";
import type { Customer } from "./payment";
import type { quoteCart } from "./catalog";
let pool: Pool | undefined;
export function database() {
  if (!process.env.DATABASE_URL)
    throw new Error("Order storage is not connected.");
  return (pool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 3,
    connectionTimeoutMillis: 5000,
    query_timeout: 8000,
  }));
}
export type Order = {
  id: string;
  request_key: string;
  access_hash: string;
  request_hash: string;
  provider_id: string | null;
  payment_id: string | null;
  amount: number;
  snapshot: ReturnType<typeof quoteCart>;
  customer: Customer;
  status: "creating" | "pending" | "paid" | "refunded";
};
export async function getOrder(id: string) {
  return (
    await database().query<Order>("SELECT * FROM shop_orders WHERE id=$1", [id])
  ).rows[0];
}
export async function rateLimit(key: string) {
  const r = await database().query<{ hits: number }>(
    `INSERT INTO shop_rate_limits(key,hits,expires_at) VALUES($1,1,NOW()+INTERVAL '10 minutes') ON CONFLICT(key) DO UPDATE SET hits=CASE WHEN shop_rate_limits.expires_at<NOW() THEN 1 ELSE shop_rate_limits.hits+1 END, expires_at=CASE WHEN shop_rate_limits.expires_at<NOW() THEN NOW()+INTERVAL '10 minutes' ELSE shop_rate_limits.expires_at END RETURNING hits`,
    [key],
  );
  return r.rows[0].hits <= 10;
}
export async function markPaid(order: Order, paymentId: string) {
  await database().query(
    "UPDATE shop_orders SET status='paid',payment_id=$2,paid_at=COALESCE(paid_at,NOW()) WHERE id=$1 AND status IN ('creating','pending')",
    [order.id, paymentId],
  );
}
