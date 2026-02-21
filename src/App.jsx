import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext";
import Navbar from "./components/Navbar";
import SearchPage from "./pages/SearchPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <Navbar />
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/movie/:imdbID" element={<MovieDetailPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer className="app-footer">
            Movie data provided by{" "}
            <a href="https://www.omdbapi.com/" target="_blank" rel="noopener noreferrer">
              OMDb API
            </a>
            . Built with React &amp; React Router.
          </footer>
        </div>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;