import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetails } from "../services/omdbApi";
import { useFavorites } from "../context/FavoritesContext";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import "./MovieDetailPage.css";

const PLACEHOLDER = "https://via.placeholder.com/400x600/1a1a2e/e5b050?text=No+Poster";

const MovieDetailPage = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const favorite = movie ? isFavorite(movie.imdbID) : false;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const fetchDetails = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getMovieDetails(imdbID);
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [imdbID]);

  const handleFavoriteToggle = () => {
    if (!movie) return;
    favorite ? removeFavorite(movie.imdbID) : addFavorite({ imdbID: movie.imdbID, Title: movie.Title, Poster: movie.Poster, Year: movie.Year, Type: movie.Type });
  };

  const renderRating = (ratingStr) => {
    if (!ratingStr || ratingStr === "N/A") return null;
    const percent = (parseFloat(ratingStr) / 10) * 100;
    return (
      <div className="imdb-rating">
        <div className="rating-stars-track">
          <div className="rating-stars-fill" style={{ width: `${percent}%` }} />
        </div>
        <span className="rating-label">{ratingStr} / 10</span>
      </div>
    );
  };

  if (isLoading) return <LoadingSpinner text="Loading details…" />;
  if (error) return <div style={{ padding: "2rem" }}><ErrorMessage message={error} onRetry={() => navigate(-1)} /></div>;
  if (!movie) return null;

  const posterSrc = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER;

  return (
    <main className="detail-page">
      <div className="detail-topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      </div>
      <div className="detail-layout">
        <aside className="detail-poster-col">
          <div className="detail-poster-wrap">
            <img src={posterSrc} alt={`${movie.Title} poster`} className="detail-poster" onError={(e) => { e.target.src = PLACEHOLDER; }} />
          </div>
          <button className={`detail-fav-btn ${favorite ? "detail-fav-btn--active" : ""}`} onClick={handleFavoriteToggle}>
            {favorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
          </button>
          <a href={`https://www.imdb.com/title/${movie.imdbID}`} target="_blank" rel="noopener noreferrer" className="imdb-link">
            View on IMDb ↗
          </a>
        </aside>

        <section className="detail-info-col">
          <div className="detail-header">
            <div className="detail-meta-row">
              {movie.Type && <span className={`detail-type-badge detail-type-badge--${movie.Type}`}>{movie.Type}</span>}
              {movie.Rated && movie.Rated !== "N/A" && <span className="detail-rated">{movie.Rated}</span>}
            </div>
            <h1 className="detail-title">{movie.Title}</h1>
            <div className="detail-sub-meta">
              {movie.Year !== "N/A" && <span className="meta-pill">{movie.Year}</span>}
              {movie.Runtime !== "N/A" && <span className="meta-pill">{movie.Runtime}</span>}
              {movie.Genre !== "N/A" && <span className="meta-pill">{movie.Genre}</span>}
            </div>
          </div>

          {movie.imdbRating && movie.imdbRating !== "N/A" && (
            <div className="detail-section">
              <h2 className="section-label">IMDb Rating</h2>
              {renderRating(movie.imdbRating)}
              {movie.imdbVotes !== "N/A" && <p className="votes-count">{movie.imdbVotes} votes</p>}
            </div>
          )}

          {movie.Ratings?.length > 0 && (
            <div className="detail-section">
              <h2 className="section-label">Ratings</h2>
              <div className="ratings-list">
                {movie.Ratings.map((r) => (
                  <div key={r.Source} className="rating-chip">
                    <span className="rating-source">{r.Source}</span>
                    <span className="rating-value">{r.Value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {movie.Plot && movie.Plot !== "N/A" && (
            <div className="detail-section">
              <h2 className="section-label">Plot</h2>
              <p className="detail-plot">{movie.Plot}</p>
            </div>
          )}

          <div className="detail-section detail-grid">
            {movie.Director && movie.Director !== "N/A" && <div className="detail-field"><span className="field-label">Director</span><span className="field-value">{movie.Director}</span></div>}
            {movie.Writer && movie.Writer !== "N/A" && <div className="detail-field"><span className="field-label">Writer</span><span className="field-value">{movie.Writer}</span></div>}
            {movie.Actors && movie.Actors !== "N/A" && <div className="detail-field detail-field--full"><span className="field-label">Cast</span><span className="field-value">{movie.Actors}</span></div>}
            {movie.Language && movie.Language !== "N/A" && <div className="detail-field"><span className="field-label">Language</span><span className="field-value">{movie.Language}</span></div>}
            {movie.Country && movie.Country !== "N/A" && <div className="detail-field"><span className="field-label">Country</span><span className="field-value">{movie.Country}</span></div>}
            {movie.BoxOffice && movie.BoxOffice !== "N/A" && <div className="detail-field"><span className="field-label">Box Office</span><span className="field-value">{movie.BoxOffice}</span></div>}
          </div>

          {movie.Awards && movie.Awards !== "N/A" && (
            <div className="detail-section awards-section">
              <span className="awards-icon">🏆</span>
              <p className="awards-text">{movie.Awards}</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default MovieDetailPage;