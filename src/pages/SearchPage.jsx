import React from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useSearch from "../hooks/useSearch";
import "./SearchPage.css";

const SearchPage = () => {
  const { query, type, movies, totalResults, totalPages, currentPage, setCurrentPage, isLoading, error, hasSearched, handleSearch, handleTypeChange } = useSearch();

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="search-page">
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <p className="hero-eyebrow">Discover Cinema</p>
          <h1 className="hero-title">Find Any Movie,<br /><span className="hero-title--accent">Any Series</span></h1>
          <p className="hero-subtitle">Powered by the Open Movie Database — search over 8 million titles.</p>
          <SearchBar onSearch={handleSearch} onTypeChange={handleTypeChange} currentType={type} isLoading={isLoading} />
        </div>
      </section>

      <section className="results-section">
        <div className="results-inner">
          {hasSearched && !isLoading && !error && movies.length > 0 && (
            <div className="results-meta">
              <span className="results-count">
                <strong>{totalResults.toLocaleString()}</strong> results for <em>"{query}"</em>
                {type !== "all" && <span className="results-type"> · {type}s</span>}
              </span>
              <span className="results-page">Page {currentPage} of {totalPages}</span>
            </div>
          )}

          {isLoading && <LoadingSpinner text="Searching titles…" />}
          {!isLoading && error && <ErrorMessage message={error} onRetry={() => handleSearch(query, type)} />}

          {!isLoading && !error && hasSearched && movies.length === 0 && (
            <div className="no-results">
              <span className="no-results-icon">🎞️</span>
              <h2 className="no-results-title">No results found</h2>
              <p className="no-results-text">We couldn't find anything for <strong>"{query}"</strong>.</p>
            </div>
          )}

          {!hasSearched && (
            <div className="empty-state">
              <div className="empty-icons">🎬 🍿 🎭</div>
              <p className="empty-text">Search for a movie, TV series, or episode above to get started.</p>
            </div>
          )}

          {!isLoading && movies.length > 0 && (
            <>
              <div className="movies-grid">
                {movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          )}
        </div>
      </section>
    </main>
  );
};

export default SearchPage;