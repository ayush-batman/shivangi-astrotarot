# Shivangi Rai revamp

## Ready in the preview

- White and gold design with deep-red accents.
- Shivangi’s current portrait at the top, including on phones.
- Updated home, about, services and contact pages.
- Consultation enquiries go to the live site’s WhatsApp number, +91 9560679040.
- Blog index with three draft articles and individual article pages.
- Planned tarot-deck and hamper collections with enquiry links.
- Certification rendering is prepared in `lib/content.ts`; it remains hidden until genuine certificate details and images are provided.
- OpenSourceUI’s WhatsApp icon is reused with its MIT notice in `OPENSOURCEUI-LICENSE`.

## Client material still needed

New portraits; final logo instructions; certificate images, names and issuers; approval of blog copy; confirmation of testimonials already displayed on the live website. No awards, rankings, dates, credentials or customer counts have been invented.

## How product sales should work

The preview currently accepts enquiries, not orders or payments. Before enabling purchases, supply the actual products, photos, prices, stock, shipping destinations and charges, dispatch expectations, cancellation/return terms, and payment-account setup.

The intended purchase flow is: product → quantity → contact and delivery address → shipping total → payment → confirmed order. A server must calculate the amount from the stored product price. A verified payment notification should mark the order paid, record it in an order list, and trigger a receipt. Dispatch should add a tracking link; enquiries and exceptions can continue on WhatsApp.

For a small launch, keep the current enquiry approach until these details are ready. For regular orders, connect a managed commerce system to handle stock, payments and fulfilment. Do not turn the archived consultation-payment handlers back on as a product checkout: they did not record fulfilled orders and accepted a client-supplied amount. They now report that checkout is unavailable.

## Review status

Build, TypeScript and lint pass. Twelve local route checks pass, including the old booking redirect and a genuine 404. Checked desktop homepage, consultation navigation, phone layout and mobile menu closure in the browser. WhatsApp destinations were inspected without sending messages. No full purchase flow exists yet. No before/after speed benchmark was run; pages are pre-rendered, images use responsive sizing and nonessential movement is reduced.

This is a preview deployment. The live domain has not been promoted. Search indexing is disabled for this review version and needs to be enabled when the approved version is promoted. The source repository was an older snapshot than the live website, so key live content, assets and the current contact number were carried over during the rebuild.
