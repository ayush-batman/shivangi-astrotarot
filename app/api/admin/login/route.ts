import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import {
  adminConfigured,
  adminCookie,
  matchesPassword,
  makeSession,
} from "@/lib/shop/admin";
import { rateLimit } from "@/lib/shop/store";
import { sameOrigin } from "@/lib/shop/provider";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  if (!adminConfigured())
    return Response.redirect(
      new URL("/admin/orders?error=setup", req.url),
      303,
    );
  try {
    const key = createHash("sha256")
      .update(
        "admin:" +
          (req.headers.get("x-forwarded-for")?.split(",")[0] || "local"),
      )
      .digest("hex");
    if (!(await rateLimit(key)))
      return Response.redirect(
        new URL("/admin/orders?error=wait", req.url),
        303,
      );
    const data = await req.formData();
    const password = data.get("password");
    if (typeof password !== "string" || !matchesPassword(password))
      return Response.redirect(
        new URL("/admin/orders?error=login", req.url),
        303,
      );
    (await cookies()).set(adminCookie, makeSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 28800,
      path: "/",
    });
    return Response.redirect(new URL("/admin/orders", req.url), 303);
  } catch {
    return Response.redirect(
      new URL("/admin/orders?error=setup", req.url),
      303,
    );
  }
}
