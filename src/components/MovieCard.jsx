import React from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import "./MovieCard.css";

const PLACEHOLDER = "https://via.placeholder.com/300x445/1a1a2e/e5b050?text=No+Poster";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(movie.imdbID);
  const posterSrc = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER;

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    favorite ? removeFavorite(movie.imdbID) : addFavorite(movie);
  };

  return (
    <article
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/movie/${movie.imdbID}`)}
    >
      <div className="card-poster-wrapper">
        <img
          src={posterSrc}
          alt={`${movie.Title} poster`}
          className="card-poster"
          loading="lazy"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        <span className={`type-badge type-badge--${movie.Type}`}>{movie.Type}</span>
        <button className={`fav-btn ${favorite ? "fav-btn--active" : ""}`} onClick={handleFavoriteClick}>
          {favorite ? "♥" : "♡"}
        </button>
        <div className="card-overlay">
          <span className="overlay-text">View Details</span>
        </div>
      </div>
      <div className="card-info">
        <h3 className="card-title" title={movie.Title}>{movie.Title}</h3>
        <span className="card-year">{movie.Year}</span>
      </div>
    </article>
  );
};

export default MovieCard;