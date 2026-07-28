import SearchForm from "./SearchForm";
import BookShowcase from "./BookShowcase";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero__panel">
        <h1 className="hero__title">Book Finder</h1>
        <p className="hero__subtitle">
          Personalized recommendations based on your mood and interests
        </p>

        <SearchForm />
      </div>

      <div className="hero__gallery">
        <BookShowcase />
      </div>
    </section>
  );
}
