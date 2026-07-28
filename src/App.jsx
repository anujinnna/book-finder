import { useState } from "react";
import "./App.css";
import SearchForm from "./components/SearchForm";
import BookShowcase from "./components/BookShowcase";
import SearchResults from "./components/SearchResults";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";

const searchUrl = (query) =>
  `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i`;

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (searchText) => {
    // хоосон утгын анхааруулгыг SearchForm өөрөө харуулна
    if (!searchText.trim()) {
      return;
    }

    setError("");
    setLoading(true);

    try {
      const searchRes = await fetch(searchUrl(searchText));
      if (!searchRes.ok) {
        throw new Error("Server error, try again");
      }

      const searchData = await searchRes.json();
      // үр дүн олдоогүйг BookList-ийн хоосон төлөв харуулна
      setBooks(searchData.docs || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app">
      <Navbar />
      <div className="page">
        <Routes>
          <Route
            path="/"
            element={
              <section className="hero">
                <div className="hero__panel">
                  <h1 className="hero__title">Book Finder</h1>
                  <p className="hero__subtitle">
                    Personalized recommendations based on your mood and
                    interests
                  </p>

                  <ul className="hero__badges">
                    <li className="badge">
                      <span className="badge__icon badge__icon--ai">✦</span>
                      AI-powered picks
                    </li>
                    <li className="badge">
                      <span className="badge__icon badge__icon--star">★</span>
                      Award winners
                    </li>
                  </ul>

                  <SearchForm />
                </div>

                <div className="hero__gallery">
                  <BookShowcase />
                </div>
              </section>
            }
          ></Route>

          <Route
            path="/search"
            element={
              <SearchResults
                books={books}
                loading={loading}
                error={error}
                onSearch={handleSearch}
              />
            }
          ></Route>
        </Routes>
      </div>
    </main>
  );
}

export default App;
