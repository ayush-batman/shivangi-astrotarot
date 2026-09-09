import Link from "next/link";
import { notFound } from "next/navigation";
import { products, formatMoney } from "@/lib/shop/catalog";
import { whatsapp } from "@/lib/content";
import { ProductArt } from "@/app/components/product-art";
import { AddToBag } from "@/app/components/bag";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: products.find((p) => p.id === slug)?.name || "Product not found",
  };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.id === slug);
  if (!p) notFound();
  return (
    <section className="section wrap product-detail">
      <div>
        <Link className="text-link" href="/shop">
          ← Back to the collection
        </Link>
        <ProductArt type={p.art} />
      </div>
      <div className="product-description">
        <p className="eyebrow">{p.category}</p>
        <h1>{p.name}</h1>
        <p>{p.description}</p>
        <div className="product-price">
          {p.pricePaise === null
            ? "Price to be announced"
            : formatMoney(p.pricePaise)}
        </div>
        <AddToBag id={p.id} available={p.available} />
        <ul>
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="product-note">
          This is a preview of the upcoming collection. The illustration is a
          design concept, not the final product.
        </p>
        <a
          className="text-link"
          href={whatsapp(
            `Hi Shivangi, I would like to know more about ${p.name}.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Enquire about this piece ↗
        </a>
      </div>
    </section>
  );
}
