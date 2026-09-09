import Razorpay from "razorpay";
export function provider() {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  });
}
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  try {
    return (
      !!origin &&
      new URL(origin).host ===
        (req.headers.get("host") || new URL(req.url).host)
    );
  } catch {
    return false;
  }
}
export const jsonHeaders = { "Cache-Control": "no-store" };
