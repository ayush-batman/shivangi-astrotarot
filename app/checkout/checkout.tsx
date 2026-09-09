"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useBag } from "@/app/components/bag";
import { ProductArt } from "@/app/components/product-art";
import { products, formatMoney, shippingPaise } from "@/lib/shop/catalog";
import { whatsapp } from "@/lib/content";
type PaymentResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};
type RazorpayOptions = {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: PaymentResponse) => void;
  modal: { ondismiss: () => void };
};
declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (name: string, callback: () => void) => void;
    };
  }
}
let scriptPromise: Promise<void> | undefined;
function loadPaymentScript() {
  if (window.Razorpay) return Promise.resolve();
  return (scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = undefined;
      script.remove();
      reject(new Error("The payment window could not load. Please try again."));
    };
    document.body.appendChild(script);
  }));
}
type Receipt = { id: string; token: string; status: string };
export function Checkout({ enabled }: { enabled: boolean }) {
  const { items, set, clear, ready } = useBag();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const request = useRef<{ key: string; token: string } | null>(null);
  const lines = items.flatMap((i) => {
    const p = products.find((p) => p.id === i.id);
    return p ? [{ ...p, quantity: i.quantity }] : [];
  });
  const priced =
    lines.length > 0 &&
    lines.every((p) => p.available && p.pricePaise !== null) &&
    shippingPaise !== null;
  const subtotal = lines.reduce(
    (n, p) => n + (p.pricePaise || 0) * p.quantity,
    0,
  );
  const payable = enabled && priced;
  useEffect(() => {
    const raw = sessionStorage.getItem("shivangi-order");
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        if (typeof saved.id === "string" && typeof saved.token === "string") {
          fetch(`/api/orders/status?id=${encodeURIComponent(saved.id)}`, {
            headers: { Authorization: `Bearer ${saved.token}` },
          })
            .then((r) => r.json())
            .then((result) =>
              setReceipt({ ...saved, status: result.status || "pending" }),
            )
            .catch(() => setReceipt({ ...saved, status: "pending" }));
        }
      } catch {}
    }
  }, []);
  function remember(value: Receipt) {
    setReceipt(value);
    sessionStorage.setItem("shivangi-order", JSON.stringify(value));
  }
  async function checkStatus() {
    if (!receipt) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        `/api/orders/status?id=${encodeURIComponent(receipt.id)}`,
        { headers: { Authorization: `Bearer ${receipt.token}` } },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      remember({ ...receipt, status: data.status });
      if (data.status === "paid") clear();
    } catch {
      setError(
        "We could not refresh the status. Please contact Shivangi with the reference below.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function pay(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!payable || busy) return;
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const customer = Object.fromEntries(form.entries());
    customer.country = "IN";
    try {
      await loadPaymentScript();
      if (!request.current)
        request.current = {
          key: crypto.randomUUID(),
          token: Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) =>
            x.toString(16).padStart(2, "0"),
          ).join(""),
        };
      const credentials = request.current;
      const response = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customer,
          requestKey: credentials.key,
          accessToken: credentials.token,
        }),
      });
      const order = await response.json();
      if (!response.ok) throw new Error(order.error);
      const current = {
        id: order.id,
        token: credentials.token,
        status: "pending",
      };
      remember(current);
      const checkout = new window.Razorpay!({
        key: order.keyId,
        order_id: order.providerId,
        amount: order.amount,
        currency: order.currency,
        name: "Shivangi Rai",
        description: "The Shivangi Rai collection",
        prefill: {
          name: String(customer.name),
          email: String(customer.email),
          contact: String(customer.phone),
        },
        theme: { color: "#7c282d" },
        handler: async (result) => {
          try {
            const verification = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...result,
                id: order.id,
                accessToken: credentials.token,
              }),
            });
            const data = await verification.json();
            if (!verification.ok) throw new Error(data.error);
            remember({ ...current, status: data.status });
            if (data.status === "paid") clear();
          } catch {
            setError(
              "Payment confirmation is delayed. Do not pay again. Refresh the order status or contact Shivangi.",
            );
          } finally {
            setBusy(false);
          }
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setError(
              "The payment window was closed. Check the order status before attempting another payment.",
            );
          },
        },
      });
      checkout.on("payment.failed", () => {
        setError(
          "The payment did not complete. Please check the order status or contact Shivangi.",
        );
        setBusy(false);
      });
      checkout.open();
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Checkout is unavailable. Please try again.",
      );
      setBusy(false);
    }
  }
  if (!ready)
    return (
      <section className="section wrap">
        <h1>Your bag</h1>
        <div className="bag-skeleton" aria-label="Loading your bag" />
      </section>
    );
  if (receipt)
    return (
      <section className="section wrap receipt">
        <p className="eyebrow">YOUR ORDER</p>
        <h1>
          {receipt.status === "paid"
            ? "Thank you. It’s confirmed."
            : receipt.status === "refunded"
              ? "Your payment was refunded."
              : "Let’s check your payment."}
        </h1>
        <p>
          {receipt.status === "paid"
            ? "Your payment has been verified and your order saved. Contact Shivangi with your reference for delivery updates."
            : "A payment has not been confirmed here yet. If money was deducted, do not pay again. Refresh the status or contact Shivangi."}
        </p>
        <div className="order-reference">
          <span>ORDER REFERENCE</span>
          <strong>{receipt.id}</strong>
        </div>
        {error && (
          <p className="checkout-error" role="alert">
            {error}
          </p>
        )}
        <button className="button" onClick={checkStatus} disabled={busy}>
          {busy ? "Checking…" : "Refresh order status"}
        </button>
        <a
          className="text-link"
          href={whatsapp(
            `Hi Shivangi, could you help with my shop order ${receipt.id}?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ask about my order ↗
        </a>
        {receipt.status === "paid" && (
          <button
            className="text-link"
            onClick={() => {
              sessionStorage.removeItem("shivangi-order");
              setReceipt(null);
            }}
          >
            Continue browsing
          </button>
        )}
      </section>
    );
  if (!lines.length)
    return (
      <section className="section wrap empty-bag">
        <p className="eyebrow">YOUR BAG</p>
        <span className="gold-star">✦</span>
        <h1>
          A little space
          <br />
          for something meaningful.
        </h1>
        <p>
          Your bag is empty. Explore the upcoming collection and find something
          that speaks to you.
        </p>
        <Link href="/shop" className="button">
          Explore the collection ↗
        </Link>
      </section>
    );
  return (
    <section className="section wrap checkout-page">
      <div className="checkout-title">
        <p className="eyebrow">THE SHIVANGI RAI COLLECTION</p>
        <h1>Your bag.</h1>
        <Link href="/shop" className="text-link">
          ← Continue exploring
        </Link>
      </div>
      <div className="checkout-grid">
        <div>
          <div className="bag-items">
            {lines.map((p) => (
              <article key={p.id}>
                <ProductArt type={p.art} />
                <div>
                  <Link href={`/shop/${p.id}`}>
                    <h2>{p.name}</h2>
                  </Link>
                  <p>
                    {p.pricePaise === null
                      ? "Price to be announced"
                      : formatMoney(p.pricePaise)}
                  </p>
                  <div className="quantity">
                    <button
                      aria-label={`Remove one ${p.name}`}
                      onClick={() => set(p.id, p.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{p.quantity}</span>
                    <button
                      aria-label={`Add one ${p.name}`}
                      disabled={p.quantity >= 5}
                      onClick={() => set(p.id, p.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      className="remove-item"
                      onClick={() => set(p.id, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="delivery-form">
            <h2>Delivery details</h2>
            {!payable && (
              <p className="checkout-notice">
                You’re previewing the collection. Checkout will open once
                prices, delivery details and payments are ready. No payment can
                be taken yet.
              </p>
            )}
            <form onSubmit={pay}>
              <fieldset disabled={!payable || busy}>
                <div className="form-grid">
                  <label>
                    Full name
                    <input
                      name="name"
                      required
                      autoComplete="name"
                      minLength={2}
                      maxLength={120}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={120}
                    />
                  </label>
                  <label>
                    Mobile number
                    <input
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      pattern="(?:\+91[ -]?)?[6-9][0-9]{9}"
                      placeholder="10 digit mobile number"
                    />
                  </label>
                  <label>
                    Country
                    <input value="India" readOnly />
                  </label>
                  <label className="full-field">
                    Delivery address
                    <input
                      name="address"
                      required
                      autoComplete="street-address"
                      minLength={8}
                      maxLength={300}
                    />
                  </label>
                  <label>
                    City
                    <input
                      name="city"
                      required
                      autoComplete="address-level2"
                      minLength={2}
                      maxLength={120}
                    />
                  </label>
                  <label>
                    State
                    <input
                      name="state"
                      required
                      autoComplete="address-level1"
                      minLength={2}
                      maxLength={120}
                    />
                  </label>
                  <label>
                    PIN code
                    <input
                      name="pincode"
                      required
                      autoComplete="postal-code"
                      pattern="[1-9][0-9]{5}"
                      maxLength={6}
                    />
                  </label>
                </div>
                <label className="checkout-consent">
                  <input type="checkbox" name="consent" required /> I agree to
                  the <Link href="/shop/policies">shop policies</Link> and{" "}
                  <Link href="/privacy-policy">privacy policy</Link>.
                </label>
                <button className="button" type="submit">
                  {busy
                    ? "Preparing secure checkout…"
                    : payable
                      ? `Pay ${formatMoney(subtotal + (shippingPaise || 0))}`
                      : "Checkout opens soon"}{" "}
                  <span>↗</span>
                </button>
              </fieldset>
              {error && (
                <p className="checkout-error" role="alert">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
        <aside className="order-summary">
          <p className="eyebrow">YOUR ORDER, AT A GLANCE</p>
          <h2>Order summary</h2>
          <div>
            <span>Items</span>
            <span>{priced ? formatMoney(subtotal) : "Price pending"}</span>
          </div>
          <div>
            <span>Delivery</span>
            <span>
              {shippingPaise === null
                ? "To be confirmed"
                : formatMoney(shippingPaise)}
            </span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>
              {priced
                ? formatMoney(subtotal + shippingPaise!)
                : "Not yet available"}
            </span>
          </div>
          <p>
            {payable
              ? "You’ll complete payment in Razorpay’s secure payment window."
              : "Your bag is a preview. You will see a confirmed total before any payment."}
          </p>
          <a
            className="text-link"
            href={whatsapp(
              "Hi Shivangi, I would like to know more about the shop collection.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask about the collection ↗
          </a>
        </aside>
      </div>
    </section>
  );
}
