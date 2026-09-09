import { articles } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  return { title: a?.title ?? "Article", description: a?.excerpt };
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  return (
    <article className="article-detail">
      <Link href="/blog" className="text-link">
        ← Back to the journal
      </Link>
      <p className="eyebrow">
        {a.category} · {a.read}
      </p>
      <h1>{a.title}</h1>
      <p className="article-intro">{a.excerpt}</p>
      <Image
        src={a.image}
        alt=""
        width={1000}
        height={600}
        sizes="(max-width:760px) 90vw,760px"
        priority
      />
      {a.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.text}</p>
        </section>
      ))}
      <Link href="/contact" className="button">
        Explore a consultation ↗
      </Link>
    </article>
  );
}
