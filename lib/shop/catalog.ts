export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string[];
  pricePaise: number | null;
  available: boolean;
  art: "deck" | "hamper";
};
// Prices, contents and stock must be approved by Shivangi before enabling sales.
export const products: Product[] = [
  {
    id: "shivangi-tarot-deck",
    name: "The Shivangi tarot deck",
    category: "THE SIGNATURE DECK",
    description:
      "A personal connection to the cards. Shivangi’s own tarot deck is taking shape, with more details to come.",
    details: [
      "Final artwork and deck contents to be announced",
      "Pricing and availability will be confirmed before launch",
    ],
    pricePaise: null,
    available: false,
    art: "deck",
  },
  {
    id: "curated-hamper",
    name: "A thoughtful hamper",
    category: "THE GIFT COLLECTION",
    description:
      "For a meaningful occasion or a moment just for you. Discover Shivangi’s upcoming collection of curated hampers.",
    details: [
      "Final contents and packaging to be announced",
      "Pricing and delivery details will be confirmed before launch",
    ],
    pricePaise: null,
    available: false,
    art: "hamper",
  },
];
export const shippingPaise: number | null = null;
export const formatMoney = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(paise / 100);
export type CartItem = { id: string; quantity: number };
export function quoteCart(
  items: unknown,
  catalog: Product[] = products,
  shipping: number | null = shippingPaise,
) {
  if (!Array.isArray(items) || items.length < 1 || items.length > 10)
    throw new Error("Choose between 1 and 10 products.");
  const seen = new Set<string>();
  const lines = items.map((item) => {
    if (
      !item ||
      typeof item.id !== "string" ||
      seen.has(item.id) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 5
    )
      throw new Error("Please check the products and quantities in your bag.");
    seen.add(item.id);
    const product = catalog.find((p) => p.id === item.id);
    if (
      !product ||
      !product.available ||
      !Number.isSafeInteger(product.pricePaise) ||
      (product.pricePaise ?? 0) <= 0
    )
      throw new Error("This product is not available to purchase yet.");
    return {
      id: product.id,
      name: product.name,
      quantity: item.quantity,
      unitPaise: product.pricePaise as number,
    };
  });
  if (!Number.isSafeInteger(shipping) || (shipping ?? -1) < 0)
    throw new Error("Delivery pricing has not been confirmed yet.");
  const subtotal = lines.reduce(
    (sum, line) => sum + line.unitPaise * line.quantity,
    0,
  );
  const total = subtotal + shipping!;
  if (!Number.isSafeInteger(total) || total > 10000000)
    throw new Error("This order needs to be arranged directly with Shivangi.");
  return {
    lines,
    subtotal,
    shipping: shipping!,
    total,
    currency: "INR" as const,
  };
}
