import { validSignature, capturedPaymentMatches } from "@/lib/shop/payment";
import { database, markPaid, type Order } from "@/lib/shop/store";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!process.env.RAZORPAY_WEBHOOK_SECRET || !process.env.DATABASE_URL)
    return Response.json({ error: "Not configured." }, { status: 503 });
  const raw = await req.text();
  if (raw.length > 1000000) return new Response(null, { status: 413 });
  if (
    !validSignature(
      raw,
      req.headers.get("x-razorpay-signature"),
      process.env.RAZORPAY_WEBHOOK_SECRET,
    )
  )
    return Response.json({ error: "Invalid signature." }, { status: 400 });
  try {
    const event = JSON.parse(raw);
    if (event.event !== "payment.captured")
      return Response.json({ received: true });
    const payment = event.payload?.payment?.entity;
    if (!payment?.order_id)
      return Response.json({ error: "Missing payment." }, { status: 400 });
    const order = (
      await database().query<Order>(
        "SELECT * FROM shop_orders WHERE provider_id=$1",
        [payment.order_id],
      )
    ).rows[0];
    if (!order)
      return Response.json(
        { error: "Order not available yet." },
        { status: 503 },
      );
    if (
      !capturedPaymentMatches(payment, {
        provider_id: order.provider_id!,
        amount: order.amount,
      })
    )
      return Response.json({ error: "Payment mismatch." }, { status: 400 });
    await markPaid(order, payment.id);
    return Response.json({ received: true });
  } catch {
    return Response.json({ error: "Retry later." }, { status: 500 });
  }
}
