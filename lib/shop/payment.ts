import { createHmac, timingSafeEqual } from "node:crypto";
export type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: "IN";
};
export function validateCustomer(value: unknown): Customer {
  if (!value || typeof value !== "object")
    throw new Error("Please add your delivery details.");
  const input = value as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const key of [
    "name",
    "email",
    "phone",
    "address",
    "city",
    "state",
    "pincode",
  ]) {
    if (typeof input[key] !== "string")
      throw new Error("Please complete your delivery details.");
    result[key] = input[key].trim();
    if (
      result[key].length < 2 ||
      result[key].length > (key === "address" ? 300 : 120)
    )
      throw new Error("Please check your delivery details.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email))
    throw new Error("Please enter a valid email address.");
  if (!/^(?:\+91[ -]?)?[6-9]\d{9}$/.test(result.phone))
    throw new Error("Please enter a valid Indian mobile number.");
  if (!/^[1-9]\d{5}$/.test(result.pincode))
    throw new Error("Please enter a valid six digit PIN code.");
  if (input.country !== "IN")
    throw new Error("Online delivery is currently limited to India.");
  return { ...result, country: "IN" } as Customer;
}
export function validSignature(
  payload: string,
  signature: unknown,
  secret: string,
) {
  if (typeof signature !== "string" || !/^[a-f0-9]{64}$/i.test(signature))
    return false;
  return timingSafeEqual(
    Buffer.from(signature, "hex"),
    createHmac("sha256", secret).update(payload).digest(),
  );
}
export function capturedPaymentMatches(
  payment: {
    order_id?: string;
    status?: string;
    currency?: string;
    amount?: number | string;
  },
  order: { provider_id: string; amount: number },
) {
  return (
    payment.order_id === order.provider_id &&
    payment.status === "captured" &&
    payment.currency === "INR" &&
    Number(payment.amount) === order.amount
  );
}
export function checkoutEnabled() {
  return (
    process.env.SHOP_CHECKOUT_ENABLED === "true" &&
    Boolean(
      process.env.DATABASE_URL &&
      process.env.RAZORPAY_KEY_ID &&
      process.env.RAZORPAY_KEY_SECRET &&
      process.env.RAZORPAY_WEBHOOK_SECRET &&
      process.env.SHOP_POLICIES_APPROVED === "true",
    )
  );
}
