import React from "react";
import "../styles.css";
import Moviecard from "./MovieCard";

export default function Watchlist({ movies, watchlist, toggleWatchlist }) {
  return (
    <div>
      <h1 className="title">🎬 Your Watchlist</h1>
      <div className="watchlist">
        {watchlist.length > 0 ? (
          watchlist.map((id) => {
            const movie = movies.find((movie) => movie.id === id);
            return (
              <Moviecard
                key={movie.id}
                movie={movie}
                toggleWatchlist={toggleWatchlist}
                isWatchlisted={true}
              />
            );
          })
        ) : (
          <p className="empty-watchlist">❌ No movies in your watchlist</p>
        )}
      </div>
    </div>
  );
}
