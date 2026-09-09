import { createHash, randomUUID } from "node:crypto";
import { quoteCart } from "@/lib/shop/catalog";
import { checkoutEnabled, validateCustomer } from "@/lib/shop/payment";
import { database, rateLimit, type Order } from "@/lib/shop/store";
import { provider, sameOrigin, jsonHeaders } from "@/lib/shop/provider";
export const runtime = "nodejs";
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return Response.json({ error: "Request not allowed." }, { status: 403 });
  if (!checkoutEnabled())
    return Response.json(
      {
        error:
          "The shop is not accepting payments yet. No payment has been taken.",
      },
      { status: 503, headers: jsonHeaders },
    );
  try {
    const raw = await req.text();
    if (raw.length > 10000)
      return Response.json({ error: "Order is too large." }, { status: 413 });
    const body = JSON.parse(raw);
    if (
      !/^[a-f0-9-]{36}$/.test(body.requestKey) ||
      !/^[a-f0-9]{64}$/.test(body.accessToken)
    )
      throw new Error("Please refresh your bag and try again.");
    if (body.customer?.consent !== "on")
      throw new Error("Please accept the shop and privacy policies.");
    const quote = quoteCart(body.items);
    const customer = validateCustomer(body.customer);
    const requestHash = hash(JSON.stringify({ quote, customer }));
    if (!(await rateLimit(hash(customer.email.toLowerCase()))))
      return Response.json(
        { error: "Please wait a few minutes before trying again." },
        { status: 429 },
      );
    const id = randomUUID();
    const created = await database().query<Order>(
      `INSERT INTO shop_orders(id,request_key,access_hash,request_hash,amount,snapshot,customer) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(request_key) DO NOTHING RETURNING *`,
      [
        id,
        body.requestKey,
        hash(body.accessToken),
        requestHash,
        quote.total,
        quote,
        customer,
      ],
    );
    let order = created.rows[0];
    if (!order) {
      order = (
        await database().query<Order>(
          "SELECT * FROM shop_orders WHERE request_key=$1",
          [body.requestKey],
        )
      ).rows[0];
      if (
        !order ||
        order.access_hash !== hash(body.accessToken) ||
        order.request_hash !== requestHash
      )
        return Response.json(
          {
            error:
              "This bag has changed. Reload checkout to begin a new order.",
          },
          { status: 409 },
        );
      if (order.status === "paid")
        return Response.json(
          {
            error:
              "This order has already been paid. Please check your confirmation.",
          },
          { status: 409 },
        );
      if (!order.provider_id)
        return Response.json(
          {
            error:
              "Your order is still being prepared. Please contact Shivangi before trying again.",
          },
          { status: 409 },
        );
    } else {
      const remote = await provider().orders.create({
        amount: quote.total,
        currency: "INR",
        receipt: id,
        notes: { shop_order_id: id },
      });
      await database().query(
        "UPDATE shop_orders SET provider_id=$2,status='pending' WHERE id=$1",
        [id, remote.id],
      );
      order = { ...order, provider_id: remote.id, status: "pending" };
    }
    return Response.json(
      {
        id: order.id,
        providerId: order.provider_id,
        amount: order.amount,
        currency: "INR",
        keyId: process.env.RAZORPAY_KEY_ID,
      },
      { headers: jsonHeaders },
    );
  } catch (error) {
    if (error instanceof SyntaxError)
      return Response.json(
        { error: "Please check your order details." },
        { status: 400 },
      );
    const known =
      error instanceof Error &&
      /^(Please|Choose|This product|Delivery pricing|This order|Online delivery)/.test(
        error.message,
      );
    return Response.json(
      {
        error: known
          ? (error as Error).message
          : "We could not prepare your order. Please contact Shivangi before trying again.",
      },
      { status: known ? 400 : 502, headers: jsonHeaders },
    );
  }
}
