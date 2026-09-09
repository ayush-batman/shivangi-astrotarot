export const metadata = { title: "Shop information" };
export default function Policies() {
  return (
    <article className="article-detail">
      <p className="eyebrow">THE COLLECTION</p>
      <h1>Before you order.</h1>
      <section>
        <h2>The shop is in preview</h2>
        <p>
          Purchases are not currently open. Product prices, final contents,
          availability, delivery coverage, dispatch times, shipping charges and
          return or cancellation terms will be published before checkout is
          enabled.
        </p>
      </section>
      <section>
        <h2>Questions about a product?</h2>
        <p>
          Email{" "}
          <a href="mailto:shivangiastro@gmail.com">shivangiastro@gmail.com</a>{" "}
          or contact Shivangi through the consultation page. Product
          illustrations on this preview are concepts; they are not photographs
          of the final products.
        </p>
      </section>
    </article>
  );
}
