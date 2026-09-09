import Image from "next/image";
import Link from "next/link";
import { articles } from "@/lib/content";
import { Arrow } from "../components/site";
export const metadata = { title: "The journal" };
export default function Blog() {
  return (
    <>
      <section className="wrap page-heading">
        <p className="eyebrow">THE JOURNAL</p>
        <h1>
          A little space
          <br />
          <em>for reflection.</em>
        </h1>
        <p>
          Thoughtful starting points for your questions, your readings and your
          everyday.
        </p>
      </section>
      <section className="wrap article-grid section journal-list">
        {articles.map((a) => (
          <Link href={`/blog/${a.slug}`} key={a.slug} className="article-card">
            <div className="article-photo">
              <Image
                src={a.image}
                alt=""
                fill
                sizes="(max-width:760px) 90vw,33vw"
              />
            </div>
            <p className="eyebrow">
              {a.category} · {a.read}
            </p>
            <h2>{a.title}</h2>
            <p>{a.excerpt}</p>
            <span className="text-link">
              Read story <Arrow />
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
