import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie, index, addToWatchlist, isInWatchlist }) {
  return (
    <div className="movie-card">
      {/* Poster */}
      <div className="movie-poster">
        <span className="poster-emoji">{movie.emoji || "🎬"}</span>
        <div className="poster-fade" />
        {isInWatchlist && (
          <div className="in-watchlist-badge">✓ Saved</div>
        )}
      </div>

      {/* Body */}
      <div className="movie-card-body">
        <div className="movie-card-number">No. {String(index + 1).padStart(2, "0")}</div>
        <div className="movie-card-title">{movie.title}</div>

        <div className="movie-card-meta">
          <span className="meta-year">{movie.year}</span>
          {movie.genre && (
            <>
              <div className="meta-dot" />
              <span className="meta-genre">{movie.genre}</span>
            </>
          )}
        </div>

        <div className="movie-card-actions">
          <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none", flex: 1 }}>
            <button className="btn btn-ghost btn-full btn-sm">▶ Details</button>
          </Link>
          <button
            className={`btn btn-sm ${isInWatchlist ? "btn-danger" : "btn-primary"}`}
            onClick={() => addToWatchlist(movie)}
            style={{ flex: 1 }}
            disabled={isInWatchlist}
          >
            {isInWatchlist ? "✓ Added" : "❤️ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;