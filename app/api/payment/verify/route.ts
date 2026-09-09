import { createHash } from "node:crypto";
import {
  checkoutEnabled,
  validSignature,
  capturedPaymentMatches,
} from "@/lib/shop/payment";
import { getOrder, markPaid } from "@/lib/shop/store";
import { provider, sameOrigin, jsonHeaders } from "@/lib/shop/provider";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return Response.json({ error: "Request not allowed." }, { status: 403 });
  if (!checkoutEnabled())
    return Response.json(
      { error: "Payment verification is not configured." },
      { status: 503 },
    );
  try {
    const body = await req.json();
    if (
      typeof body.id !== "string" ||
      !/^[a-f0-9-]{36}$/.test(body.id) ||
      typeof body.accessToken !== "string"
    )
      return Response.json({ error: "Invalid order." }, { status: 400 });
    const order = await getOrder(body.id);
    if (
      !order ||
      !order.provider_id ||
      createHash("sha256").update(body.accessToken).digest("hex") !==
        order.access_hash
    )
      return Response.json({ error: "Order not found." }, { status: 404 });
    if (
      body.razorpay_order_id !== order.provider_id ||
      !validSignature(
        `${order.provider_id}|${body.razorpay_payment_id}`,
        body.razorpay_signature,
        process.env.RAZORPAY_KEY_SECRET!,
      )
    )
      return Response.json(
        {
          error:
            "We could not verify this payment. Contact Shivangi with your order reference.",
        },
        { status: 400 },
      );
    const payment = await provider().payments.fetch(body.razorpay_payment_id);
    if (
      !capturedPaymentMatches(payment, {
        provider_id: order.provider_id,
        amount: order.amount,
      })
    )
      return Response.json(
        { status: "pending", id: order.id },
        { status: 202, headers: jsonHeaders },
      );
    await markPaid(order, payment.id);
    return Response.json(
      { status: "paid", id: order.id },
      { headers: jsonHeaders },
    );
  } catch {
    return Response.json(
      {
        error:
          "Verification is delayed. Keep your order reference and contact Shivangi. Do not pay again.",
      },
      { status: 502, headers: jsonHeaders },
    );
  }
}
