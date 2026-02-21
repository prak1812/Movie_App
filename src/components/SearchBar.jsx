import React, { useState } from "react";
import "./SearchBar.css";

const TYPE_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "movie", label: "🎬 Movies" },
  { value: "series", label: "📺 Series" },
  { value: "episode", label: "🎭 Episodes" },
];

const SearchBar = ({ onSearch, onTypeChange, currentType, isLoading }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) onSearch(inputValue.trim(), currentType);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <div className="search-input-group">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search movies, series, episodes..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label="Search movies"
        />
        <div className="filter-divider" />
        <select
          className="type-select"
          value={currentType}
          onChange={(e) => onTypeChange(e.target.value)}
        >
          {TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <button type="submit" className="search-btn" disabled={isLoading || !inputValue.trim()}>
          {isLoading ? <span className="btn-spinner" /> : "Search"}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;