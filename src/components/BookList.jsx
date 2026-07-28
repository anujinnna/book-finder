const coverUrl = (id) => `https://covers.openlibrary.org/b/id/${id}-M.jpg`;

function BookList({ books, query }) {
  if (books.length === 0) {
    return (
      <div className="results__empty">
        <span className="results__empty-icon" aria-hidden="true">
          🔍
        </span>
        <p className="results__empty-title">
          {query ? `“${query}” олдсонгүй` : "Хайлт хийгээгүй байна"}
        </p>
        <p className="results__empty-hint">
          Ном эсвэл зохиолчийн нэрийг өөр үгээр бичиж үзээрэй.
        </p>
      </div>
    );
  }

  return (
    <ul className="results-grid">
      {books.map((book) => (
        <li key={book.key} className="result-card">
          <div className="result-card__thumb">
            {book.cover_i ? (
              <img
                className="result-card__cover"
                src={coverUrl(book.cover_i)}
                alt={book.title}
                loading="lazy"
              />
            ) : (
              <span className="result-card__no-cover">No cover</span>
            )}
          </div>

          <div className="result-card__body">
            <p className="result-card__title">{book.title}</p>
            <p className="result-card__meta">
              {book.author_name ? (
                <>
                  {book.author_name.join(", ")}
                  {book.first_publish_year &&  `, ${book.first_publish_year}`}
                </>
              ) : (
                <span>Author not found.</span>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default BookList;
