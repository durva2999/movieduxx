import React, { useState } from "react";
import "../styles.css";
import Moviecard from "./MovieCard";

export default function MoviesGrid({ movies, watchlist, toggleWatchlist }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("All Genres");
  const [rating, setRating] = useState("All");

  // ✅ Genre filter
  const matchesGenre = (movie) =>
    genre === "All Genres" || movie.genre.toLowerCase() === genre.toLowerCase();

  // ✅ Search filter
  const matchesSearchTerm = (movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase());

  // ✅ Rating filter
  const matchesRating = (movie) => {
    switch (rating.toLowerCase()) {  // 🔥 fix: case-insensitive
      case "all":
        return true;
      case "good":
        return movie.rating >= 8;
      case "ok":
        return movie.rating >= 5 && movie.rating < 8;
      case "bad":
        return movie.rating < 5;
      default:
        return true;
    }
  };

  // ✅ Apply all filters
  const filteredMovies = movies.filter(
    (movie) => matchesGenre(movie) && matchesRating(movie) && matchesSearchTerm(movie)
  );

  return (
    <div className="movies-wrapper">
      {/* 🔍 Search Bar */}
      <input
        type="text"
        className="search-input"
        placeholder="🔍 Search movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* 🎛 Filter Bar */}
      <div className="filter-bar">
        <div className="filter-slot">
          <label>🎬 Genre</label>
          <select
            className="filter-dropdown"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option>All Genres</option>
            <option>Action</option>
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Horror</option>
          </select>
        </div>

        <div className="filter-slot">
          <label>⭐ Rating</label>
          <select
            className="filter-dropdown"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option>All</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>

      {/* 🎥 Movie Grid */}
      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <Moviecard
              movie={movie}
              key={movie.id}
              toggleWatchlist={toggleWatchlist}
              isWatchlisted={watchlist.includes(movie.id)}
            />
          ))
        ) : (
          <p className="no-movies">❌ No movies found</p>
        )}
      </div>
    </div>
  );
}
