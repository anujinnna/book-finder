import { useState } from "react";
import { useNavigate } from "react-router-dom";

const GENRES = [
  "Fantasy",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "Historical",
  "Horror",
  "Adventure",
];

function SearchForm({ compact = false, initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [invalid, setInvalid] = useState(false);
  const navigate = useNavigate();

  const submit = (value) => {
    if (!value.trim()) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <div className={compact ? "search search--compact" : "search"}>
      <form
        className={invalid ? "search__bar search__bar--invalid" : "search__bar"}
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
      >
        <span className="search__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <circle
              cx="11"
              cy="11"
              r="7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <line
              x1="16.5"
              y1="16.5"
              x2="21"
              y2="21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <input
          className="search__input"
          aria-label="Search books or authors"
          placeholder="Search books or authors"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setInvalid(false);
          }}
        />
        <button className="search__button" type="submit">
          Search
        </button>
      </form>

      {invalid && (
        <p className="search__alert" role="alert">
          Please enter a search term
        </p>
      )}

      {!compact && (
        <>
          {!invalid && (
            <p className="search__hint">
              Press Enter or click Search to explore recommendations
            </p>
          )}

          <p className="search__genres-label">Or choose your genre:</p>
          <ul className="genre-chips">
            {GENRES.map((genre) => (
              <li key={genre}>
                <button
                  type="button"
                  className="genre-chip"
                  onClick={() => {
                    setQuery(genre);
                    submit(genre);
                  }}
                >
                  {genre}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default SearchForm;
