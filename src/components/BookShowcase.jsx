const SHOWCASE = [
  { id: 6714050, title: "Unaccustomed Earth", author: "Jhumpa Lahiri" },
  { id: 6559532, title: "Sad Cypress", author: "Agatha Christie" },
  { id: 14846827, title: "The Kite Runner", author: "Khaled Hosseini" },
  { id: 15234963, title: "Gone Girl", author: "Gillian Flynn" },
  { id: 15158664, title: "Chamber of Secrets", author: "J. K. Rowling" },
  { id: 379932, title: "Dune", author: "Frank Herbert" },
];

export default function BookShowcase() {
  return (
    <ul className="book-grid">
      {SHOWCASE.map((book) => (
        <li key={book.id} className="book-card">
          <img
            className="book-card__cover"
            src={`https://covers.openlibrary.org/b/id/${book.id}-L.jpg`}
            alt={book.title}
            loading="lazy"
          />
          <div className="book-card__overlay">
            <p className="book-card__title">{book.title}</p>
            <p className="book-card__meta">{book.author}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
