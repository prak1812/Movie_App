import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const { favorites } = useFavorites();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🎬</span>
          <span className="brand-text">CineSearch</span>
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${location.pathname === "/" ? "active" : ""}`}>
              Search
            </Link>
          </li>
          <li>
            <Link to="/favorites" className={`nav-link ${location.pathname === "/favorites" ? "active" : ""}`}>
              Favorites
              {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;