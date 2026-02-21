import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
import "./FavoritesPage.css";

const FavoritesPage = () => {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <main className="favorites-page">
      <div className="favorites-inner">
        <header className="favorites-header">
          <h1 className="favorites-title">
            <span className="fav-icon">♥</span> My Favorites
          </h1>
          {favorites.length > 0 && (
            <p className="favorites-count">{favorites.length} saved title{favorites.length !== 1 ? "s" : ""}</p>
          )}
        </header>

        {favorites.length === 0 ? (
          <div className="favorites-empty">
            <span className="empty-icon">🎞️</span>
            <h2 className="empty-heading">No favorites yet</h2>
            <p className="empty-body">Browse movies and click the heart icon to save them here.</p>
            <Link to="/" className="go-search-btn">Start Searching →</Link>
          </div>
        ) : (
          <>
            <div className="favorites-actions">
              <button className="clear-btn" onClick={() => favorites.forEach((m) => removeFavorite(m.imdbID))}>
                Clear All
              </button>
            </div>
            <div className="favorites-grid">
              {favorites.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default FavoritesPage;