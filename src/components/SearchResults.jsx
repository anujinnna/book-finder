import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SearchForm from "./SearchForm";
import BookList from "./BookList";

export default function SearchResults({ books, loading, error, onSearch }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const lastQuery = useRef(null);

  useEffect(() => {
    if (query && lastQuery.current !== query) {
      lastQuery.current = query;
      onSearch(query);
    }
  }, [query, onSearch]);

  return (
    <section className="results">
      <div className="results__head">
        <Link className="results__back" to="/">
          <span aria-hidden="true">←</span> Back
        </Link>
        <h2 className="results__title">
          {query ? `Search results for “${query}”` : "Search results"}
        </h2>
        {!loading && books.length > 0 && (
          <span className="results__count">
            {books.length} {books.length === 1 ? "book" : "books"}
          </span>
        )}
      </div>

      <SearchForm initialQuery={query} compact />

      {loading ? (
        <ul className="results-grid" aria-label="Loading">
          {Array.from({ length: 10 }).map((_, i) => (
            <li key={i} className="skeleton-card">
              <span className="skeleton-card__thumb" />
              <span className="skeleton-card__line" />
              <span className="skeleton-card__line skeleton-card__line--short" />
            </li>
          ))}
        </ul>
      ) : error ? (
        <div className="results__error">
          <span className="results__error-icon" aria-hidden="true">
            !
          </span>
          <div>
            <p className="results__error-title">Something went wrong</p>
            <p className="results__error-text">{error}</p>
          </div>
        </div>
      ) : (
        <BookList books={books} query={query} />
      )}
    </section>
  );
}
