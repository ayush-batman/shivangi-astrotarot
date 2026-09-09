import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { quoteCart, type Product } from "../lib/shop/catalog";
import {
  validSignature,
  validateCustomer,
  capturedPaymentMatches,
  checkoutEnabled,
} from "../lib/shop/payment";
const catalog: Product[] = [
  {
    id: "test-deck",
    name: "Test deck",
    pricePaise: 149900,
    available: true,
    art: "deck",
    category: "Test",
    description: "Test fixture only",
    details: [],
  },
];
test("price comes from server catalog, ignoring a tampered client amount", () => {
  const q = quoteCart(
    [{ id: "test-deck", quantity: 2, pricePaise: 1 }],
    catalog,
    9900,
  );
  assert.equal(q.total, 309700);
  assert.equal(q.lines[0].unitPaise, 149900);
});
test("rejects duplicate, unknown, negative, fractional and excessive quantities", () => {
  for (const items of [
    [{ id: "test-deck", quantity: -1 }],
    [{ id: "test-deck", quantity: 1.5 }],
    [{ id: "test-deck", quantity: 6 }],
    [{ id: "missing", quantity: 1 }],
    [
      { id: "test-deck", quantity: 1 },
      { id: "test-deck", quantity: 1 },
    ],
  ])
    assert.throws(() => quoteCart(items, catalog, 0));
});
test("draft products and unconfigured shipping cannot be purchased", () => {
  assert.throws(() => quoteCart([{ id: "shivangi-tarot-deck", quantity: 1 }]));
  assert.throws(() =>
    quoteCart([{ id: "test-deck", quantity: 1 }], catalog, null),
  );
  assert.throws(() =>
    quoteCart(
      [{ id: "test-deck", quantity: 1 }],
      [{ ...catalog[0], available: false }],
      0,
    ),
  );
});
test("checkout signatures authenticate exact order and payment pair", () => {
  const payload = "order_test|pay_test",
    secret = "test-only-secret";
  const signature = createHmac("sha256", secret).update(payload).digest("hex");
  assert.ok(validSignature(payload, signature, secret));
  assert.equal(
    validSignature("order_other|pay_test", signature, secret),
    false,
  );
  assert.equal(validSignature(payload, "a", secret), false);
  assert.equal(validSignature(payload, "x".repeat(64), secret), false);
});
test("webhook signatures reject a tampered body", () => {
  const body = JSON.stringify({ event: "payment.captured", amount: 149900 });
  const signature = createHmac("sha256", "test").update(body).digest("hex");
  assert.ok(validSignature(body, signature, "test"));
  assert.equal(
    validSignature(body.replace("149900", "1"), signature, "test"),
    false,
  );
});
test("only captured, matching INR payments confirm an order", () => {
  const order = { provider_id: "order_1", amount: 149900 };
  const payment = {
    order_id: "order_1",
    amount: 149900,
    currency: "INR",
    status: "captured",
  };
  assert.ok(capturedPaymentMatches(payment, order));
  for (const patch of [
    { status: "authorized" },
    { status: "failed" },
    { amount: 1 },
    { currency: "USD" },
    { order_id: "order_2" },
  ])
    assert.equal(
      capturedPaymentMatches({ ...payment, ...patch }, order),
      false,
    );
});
test("validates shipping information on server", () => {
  const customer = {
    name: "Test Customer",
    email: "test@example.com",
    phone: "9000000000",
    address: "Test address, not a real order",
    city: "Delhi",
    state: "Delhi",
    pincode: "110001",
    country: "IN",
  };
  assert.equal(validateCustomer(customer).country, "IN");
  for (const patch of [
    { email: "bad" },
    { phone: "123" },
    { pincode: "000000" },
    { country: "US" },
    { address: "x" },
  ])
    assert.throws(() => validateCustomer({ ...customer, ...patch }));
});
test("checkout stays disabled without complete configuration", () => {
  assert.equal(checkoutEnabled(), false);
});
