import { cookies } from "next/headers";
import {
  createHmac,
  timingSafeEqual,
  createHash,
  randomBytes,
} from "node:crypto";
export const adminCookie = "shivangi-shop-admin";
export function adminConfigured() {
  return Boolean(
    process.env.SHOP_ADMIN_PASSWORD &&
    process.env.SHOP_ADMIN_PASSWORD.length >= 20 &&
    process.env.SHOP_ADMIN_SESSION_SECRET &&
    process.env.SHOP_ADMIN_SESSION_SECRET.length >= 32,
  );
}
export function matchesPassword(value: string) {
  const a = createHash("sha256").update(value).digest();
  const b = createHash("sha256")
    .update(process.env.SHOP_ADMIN_PASSWORD || "")
    .digest();
  return adminConfigured() && timingSafeEqual(a, b);
}
export function makeSession() {
  const data = `${Date.now() + 8 * 60 * 60 * 1000}.${randomBytes(16).toString("hex")}`;
  return `${data}.${createHmac("sha256", process.env.SHOP_ADMIN_SESSION_SECRET!).update(data).digest("hex")}`;
}
export async function isAdmin() {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(adminCookie)?.value;
  const parts = value?.split(".");
  if (
    !parts ||
    parts.length !== 3 ||
    !/^\d{13}$/.test(parts[0]) ||
    !/^[a-f0-9]{32}$/.test(parts[1]) ||
    !/^[a-f0-9]{64}$/.test(parts[2]) ||
    Number(parts[0]) < Date.now()
  )
    return false;
  const signature = createHmac("sha256", process.env.SHOP_ADMIN_SESSION_SECRET!)
    .update(`${parts[0]}.${parts[1]}`)
    .digest();
  return timingSafeEqual(signature, Buffer.from(parts[2], "hex"));
}
