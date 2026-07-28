import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="results">
      <div className="results__empty">
        <span className="results__empty-icon" aria-hidden="true">
          🧭
        </span>
        <p className="results__empty-title">Page not found</p>
        <p className="results__empty-hint">
          The page you are looking for does not exist.
        </p>
        <Link className="results__back results__back--empty" to="/">
          <span aria-hidden="true">←</span> Back to home
        </Link>
      </div>
    </section>
  );
}
