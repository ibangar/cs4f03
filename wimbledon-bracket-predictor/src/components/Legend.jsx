export default function Legend() {
  return (
    <footer className="legend">
      <span className="legend__item">
        <span className="legend__swatch legend__swatch--unseeded" /> Unseeded
      </span>
      <span className="legend__item">
        <span className="legend__swatch legend__swatch--seeded" /> Seeded
      </span>
      <span className="legend__item">
        <span className="legend__swatch legend__swatch--wildcard" /> Wild card ★
      </span>
      <span className="legend__item">
        <span className="legend__swatch legend__swatch--winner" /> Your pick ✓
      </span>
      <span className="legend__item legend__note">(Q) = Qualifier</span>
    </footer>
  );
}
