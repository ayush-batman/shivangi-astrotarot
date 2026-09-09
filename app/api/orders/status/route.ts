import { createHash } from "node:crypto";
import { getOrder } from "@/lib/shop/store";
export const runtime = "nodejs";
export async function GET(req: Request) {
  try {
    const id = new URL(req.url).searchParams.get("id");
    const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
    if (!id || !/^[a-f0-9-]{36}$/.test(id) || !token)
      return Response.json({ error: "Order not found." }, { status: 404 });
    const order = await getOrder(id);
    if (
      !order ||
      order.access_hash !== createHash("sha256").update(token).digest("hex")
    )
      return Response.json({ error: "Order not found." }, { status: 404 });
    return Response.json(
      { id: order.id, status: order.status, amount: order.amount },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { error: "Order status is temporarily unavailable." },
      { status: 503 },
    );
  }
}
