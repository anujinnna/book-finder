import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link className="navbar__brand" to="/">
        <span className="navbar__logo">📚</span>
        Book Finder
      </Link>
    </nav>
  );
}
