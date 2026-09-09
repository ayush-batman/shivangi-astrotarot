import { cookies } from "next/headers";
import { adminCookie } from "@/lib/shop/admin";
import { sameOrigin } from "@/lib/shop/provider";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  (await cookies()).delete(adminCookie);
  return Response.redirect(new URL("/admin/orders", req.url), 303);
}
