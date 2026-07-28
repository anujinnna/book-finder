import { useState } from "react";
import "./App.css";
import Home from "./components/Home";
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
          <Route path="/" element={<Home />} />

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
          />
        </Routes>
      </div>
    </main>
  );
}

export default App;
