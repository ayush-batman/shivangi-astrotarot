export function ProductArt({ type }: { type: "deck" | "hamper" }) {
  return (
    <div
      className={`product-art ${type}`}
      aria-label="Concept illustration; final product photography coming soon"
    >
      {type === "deck" ? (
        <div className="edition-card">
          <span>SHIVANGI RAI</span>
          <span className="product-sun" aria-hidden="true">
            ☼
          </span>
          <small>THE ART OF INTUITION</small>
        </div>
      ) : (
        <div className="gift-box">
          <span aria-hidden="true">✦</span>
        </div>
      )}
      <span className="concept-caption">
        CONCEPT PREVIEW · FINAL DESIGN TO COME
      </span>
    </div>
  );
}
