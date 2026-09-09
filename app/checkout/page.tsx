import { checkoutEnabled } from "@/lib/shop/payment";
import { Checkout } from "./checkout";
export const dynamic = "force-dynamic";
export const metadata = { title: "Your bag & checkout" };
export default function CheckoutPage() {
  return <Checkout enabled={checkoutEnabled()} />;
}
