import { useState, useEffect, useCallback } from "react";
import { searchMovies } from "../services/omdbApi";

const useSearch = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const totalPages = Math.ceil(totalResults / 10);

  const executeSearch = useCallback(async (searchQuery, page, contentType) => {
    if (!searchQuery.trim()) return;
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const { movies: results, totalResults: total } = await searchMovies(searchQuery, page, contentType);
      setMovies(results);
      setTotalResults(total);
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setTotalResults(0);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (hasSearched && query) executeSearch(query, currentPage, type);
  }, [currentPage]); // eslint-disable-line

  const handleSearch = (newQuery, newType) => {
    const q = newQuery !== undefined ? newQuery : query;
    const t = newType !== undefined ? newType : type;
    setQuery(q);
    setType(t);
    setCurrentPage(1);
    executeSearch(q, 1, t);
  };

  const handleTypeChange = (newType) => {
    setType(newType);
    if (query.trim()) {
      setCurrentPage(1);
      executeSearch(query, 1, newType);
    }
  };

  return {
    query, setQuery, type, movies, totalResults, totalPages,
    currentPage, setCurrentPage, isLoading, error, hasSearched,
    handleSearch, handleTypeChange,
  };
};

export default useSearch;