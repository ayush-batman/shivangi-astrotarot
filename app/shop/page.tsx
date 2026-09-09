import Link from "next/link";
import Image from "next/image";
import { products, formatMoney } from "@/lib/shop/catalog";
import { ProductArt } from "../components/product-art";
import { AddToBag } from "../components/bag";
export const metadata = { title: "The shop" };
export default function Shop() {
  return (
    <>
      <section className="page-heading wrap">
        <p className="eyebrow">THE SHIVANGI RAI COLLECTION</p>
        <h1>
          Meaningful things.
          <br />
          <em>Personal rituals.</em>
        </h1>
        <p>
          Tarot decks and thoughtful gifts, from Shivangi’s world to yours.
          Explore the collection taking shape.
        </p>
      </section>
      <div className="shop-status wrap">
        <span>THE COLLECTION IS IN THE MAKING</span>
        <p>
          Browse the concepts and preview your bag. Prices, final designs and
          delivery details will be announced before orders open.
        </p>
      </div>
      <section className="section wrap shop-products">
        {products.map((p) => (
          <article key={p.id}>
            <Link href={`/shop/${p.id}`}>
              <ProductArt type={p.art} />
            </Link>
            <p className="eyebrow">{p.category}</p>
            <Link href={`/shop/${p.id}`}>
              <h2>{p.name}</h2>
            </Link>
            <p>{p.description}</p>
            <div className="product-price">
              {p.pricePaise === null
                ? "Price to be announced"
                : formatMoney(p.pricePaise)}
            </div>
            <AddToBag id={p.id} available={p.available} />
          </article>
        ))}
      </section>
      <section className="shop-story wrap">
        <div className="shop-story-photo">
          <Image
            src="/shivangi-gifting.webp"
            alt="Shivangi sharing a gift hamper during an event"
            fill
            sizes="(max-width:760px) 90vw, 45vw"
          />
        </div>
        <div>
          <p className="eyebrow">THOUGHTFUL, BY NATURE</p>
          <h2>
            A gift can begin
            <br />
            <em>a conversation.</em>
          </h2>
          <p>
            The intention behind the collection is personal: to bring the warmth
            of Shivangi’s practice into something you can hold, keep or share.
          </p>
          <Link href="/contact" className="text-link">
            Talk to Shivangi about the collection ↗
          </Link>
        </div>
      </section>
    </>
  );
}
