import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section wrap empty-bag">
      <p className="eyebrow">404 / A DIFFERENT PATH</p>
      <span className="gold-star">✦</span>
      <h1>
        Let’s find
        <br />
        your way back.
      </h1>
      <p>This page is not here. Your next conversation still can be.</p>
      <Link href="/" className="button">
        Back to Shivangi Rai ↗
      </Link>
    </section>
  );
}
