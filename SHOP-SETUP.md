# Shop setup and remaining launch work

The storefront, product details, saved bag, delivery form, Razorpay order creation, signature verification, captured-payment confirmation, webhook, private order desk and delivery updates are implemented. Checkout is deliberately unavailable until business details and connections are complete. No real or test payment has been attempted against Razorpay.

## Configure the collection

Edit `lib/shop/catalog.ts` with confirmed product names, contents, final photos, prices in paise (₹1 = 100 paise), sale availability and shipping charge. Current deck and hamper entries are draft concepts with no price. No inventory reservation or stock synchronisation is implemented; agree a fulfilment model and inventory controls before opening limited-stock sales.

Publish the client's actual delivery coverage, dispatch estimates, refund/return/cancellation terms, business identity and tax treatment on `/shop/policies`. Replace launch-preview copy across shop and homepage when ready. Confirm prices include the appropriate taxes or implement the agreed tax calculation; no tax rate has been invented. Product illustrations are labelled concepts. Photos of people receiving hampers are event images, not endorsements or final product photos.

## Connect payments and durable storage

1. Connect a PostgreSQL database and run `db/shop.sql` once using the database owner's normal migration workflow. It creates order and request-limit tables. No remote database was modified in this task.
2. Set the variables shown in `.env.shop.example` using the approved merchant's Razorpay **test** credentials first. Do not paste secrets in chat or commit them.
3. Configure automatic capture in Razorpay and register `/api/payment/webhook` for `payment.captured`, using the same webhook secret. The signed webhook confirms payment even if the buyer closes the page. See [Razorpay integration steps](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) and [webhook documentation](https://razorpay.com/docs/webhooks/).
4. Set a strong unique owner password and random session secret to enable `/admin/orders`. Sessions last eight hours. The order desk displays the latest 100 orders, delivery details, payment state, packing/shipping stage and a courier tracking link.
5. After publishing approved shop terms, set `SHOP_POLICIES_APPROVED=true`. Enable `SHOP_CHECKOUT_ENABLED=true` only with priced, available products and configured delivery.
6. Test provider sandbox payments, cancellations, authorisation without capture, refresh after payment, duplicate webhook delivery, order persistence and owner sign-in before selecting live merchant credentials.

## Current behaviour and limits

- The server derives prices from the product catalogue, not the browser. Quantities and customer details are validated again on the server.
- Orders are saved before opening payment. Repeated identical requests reuse the same provider order; a changed request is rejected. An ambiguous provider creation failure requires reconciliation rather than creating another charge attempt.
- Only a captured payment for the stored order, exact amount and INR currency marks an order paid. A valid callback signature alone is insufficient.
- Payment references survive a browser-session reload. A private access token is required to read payment status. Pending customers are told not to pay again; support can reconcile a closed or failed payment window. Self-service retry after a dismissed checkout is not yet implemented.
- Webhooks update payment state idempotently. Refund initiation and refund-event reconciliation are not implemented; handle refunds in the merchant dashboard and add reconciliation before using this for ongoing live sales.
- Delivery updates are saved by the owner. Automatic confirmation emails, WhatsApp notifications, courier booking and customer tracking notifications are not yet connected; current follow-up is a customer-initiated WhatsApp link containing the order reference.
- Basic database-backed limits protect order creation and owner login; add hosting-level rate limits before exposing live payments. Deploy behind a proxy that overwrites forwarded IP headers.
- Customer address/contact retention, fulfilment access and deletion procedures need the owner's policy. No customer data was submitted in testing.
- Live end-to-end payment and database tests remain pending credentials and a connected database. Local tests cover price tampering, invalid carts, input validation, signatures and captured-payment matching. Browser checks cover the preview bag and disabled checkout state.
