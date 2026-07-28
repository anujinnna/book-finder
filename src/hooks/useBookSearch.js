import { useEffect, useState } from "react";

const searchUrl = (query) =>
  `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i`;

const NO_BOOKS = [];

function useBookSearch(query) {
  const trimmed = query.trim();

  const [books, setBooks] = useState(NO_BOOKS);
  const [loading, setLoading] = useState(trimmed !== "");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const run = async () => {
      if (!trimmed) {
        setBooks(NO_BOOKS);
        setError("");
        setLoading(false);
        return;
      }

      setError("");
      setLoading(true);

      try {
        const res = await fetch(searchUrl(trimmed));
        if (!res.ok) {
          throw new Error("Server error, try again");
        }

        const data = await res.json();
        if (!ignore) {
          setBooks(data.docs || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    run();

    return () => {
      ignore = true;
    };
  }, [trimmed]);

  return { books, loading, error };
}

export default useBookSearch;
