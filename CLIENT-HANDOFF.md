# Shivangi Rai website — review draft

## Design

White, warm gold and deep red; a prominent real studio portrait; clear astrology and tarot positioning; numbered sections; quieter motion; a personal story supported by the supplied temple, opening and gifting photos. Mobile opens with Shivangi's image. The original logo remains until the requested logo revisions are specified.

Selected photos: IMG_7028 (hero and about), IMG_2944 (temple), IMG_7023 (opening), IMG_7036 (gifting). Originals are unchanged; website copies are compressed WebP images. No generated portrait is used. No endorsements, awards or certifications have been invented. The homepage's unverified testimonial quotations have been removed.

## Visitor experience

- Astrology, tarot and compatibility service pages.
- Interactive reading finder that prepares a relevant WhatsApp enquiry.
- Consultation booking information and expandable FAQ.
- Blog index and three draft articles awaiting client editorial approval.
- Product collection, individual product pages, saved bag, quantity controls, removal and delivery form.
- Explicit preview state while product prices and checkout details are missing.
- Branded missing-page screen, privacy information and draft shop policy page.

## Shop implementation

Razorpay order creation and signature checking, captured-payment confirmation, a signed payment webhook, PostgreSQL order records, private owner access at `/admin/orders`, and saved delivery-stage/tracking updates are implemented in code. The account and database are not connected. No live or provider-sandbox payment has been performed. See `SHOP-SETUP.md` for configuration, testing requirements and remaining commerce work, including fulfilment/inventory decisions, refunds and notifications.

## Needed before launch

1. Confirm first products, prices, product photos, contents and availability.
2. Confirm shipping coverage, charges, dispatch timing, tax treatment and shop terms.
3. Connect approved merchant test credentials, a database and private owner access; complete end-to-end payment and order testing before live activation.
4. Supply certificates and the specific logo changes. Approve website and journal copy.
5. Review and approve the final site. Enable search indexing at launch; this draft remains noindex.

## Verification

Production build, TypeScript and lint pass. Eight payment-logic tests pass: server-owned prices, invalid carts, unpriced products, delivery validation, checkout/webhook signatures and captured-payment matching. Browser checks at desktop and 390px mobile cover the homepage, navigation, reading selection, shop, bag persistence after reload, quantity changes and removal. No horizontal overflow or broken images were observed in checked views. Checkout correctly remains unavailable; cross-origin requests and unauthorised order-management requests are rejected. Dependency audit reports no known vulnerabilities after package updates.

## Preview

Local URL: http://127.0.0.1:3048

No production deployment or live-domain change was made. Source is on the local `codex/client-revamp` branch.
