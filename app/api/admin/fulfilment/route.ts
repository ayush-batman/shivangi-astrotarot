import { isAdmin } from "@/lib/shop/admin";
import { database } from "@/lib/shop/store";
import { sameOrigin } from "@/lib/shop/provider";
export async function POST(req: Request) {
  if (!sameOrigin(req) || !(await isAdmin()))
    return new Response(null, { status: 403 });
  try {
    const form = await req.formData();
    const id = String(form.get("id"));
    const status = String(form.get("status"));
    const tracking = String(form.get("tracking") || "").trim();
    if (
      !/^[a-f0-9-]{36}$/.test(id) ||
      !["unfulfilled", "packed", "shipped", "delivered"].includes(status) ||
      tracking.length > 300
    )
      return new Response(null, { status: 400 });
    if (tracking && !/^https:\/\/[^\s]+$/.test(tracking))
      return new Response("Use a complete https tracking link.", {
        status: 400,
      });
    await database().query(
      "UPDATE shop_orders SET fulfilment_status=$2,tracking_url=$3 WHERE id=$1 AND status='paid'",
      [id, status, tracking || null],
    );
    return Response.redirect(new URL("/admin/orders", req.url), 303);
  } catch {
    return new Response("Could not update the order. Please retry.", {
      status: 503,
    });
  }
}
