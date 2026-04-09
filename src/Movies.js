import React, { useState } from "react";
import MovieCard from "./MovieCard";

const movieData = [
  { id: 1, title: "Inception",       year: 2010, genre: "Sci-Fi",   emoji: "🌀" },
  { id: 2, title: "Interstellar",    year: 2014, genre: "Sci-Fi",   emoji: "🚀" },
  { id: 3, title: "Avengers",        year: 2012, genre: "Action",   emoji: "⚡" },
  { id: 4, title: "The Dark Knight", year: 2008, genre: "Action",   emoji: "🦇" },
  { id: 5, title: "Parasite",        year: 2019, genre: "Thriller", emoji: "🎭" },
  { id: 6, title: "Dune",            year: 2021, genre: "Sci-Fi",   emoji: "🏜️" },
];

const genres = ["All", "Sci-Fi", "Action", "Thriller"];

function Movies({ addToWatchlist, watchlist }) {
  const [query, setQuery]   = useState("");
  const [genre, setGenre]   = useState("All");

  const filtered = movieData.filter((m) => {
    const matchQuery = m.title.toLowerCase().includes(query.toLowerCase());
    const matchGenre = genre === "All" || m.genre === genre;
    return matchQuery && matchGenre;
  });

  return (
    <div className="card">
      {/* Header */}
      <div className="movies-page-header">
        <div>
          <div className="section-label">Now Showing</div>
          <div className="section-title">All Movies</div>
        </div>
        <div className="count-badge">{filtered.length} titles</div>
      </div>

      {/* Search */}
      <div className="search-row">
        <input
          className="input"
          placeholder="🔍  Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Genre filter */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" }}>
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            className={`btn btn-sm ${genre === g ? "btn-primary" : "btn-ghost"}`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted2)" }}>
          <div style={{ fontSize: "40px", marginBottom: "12px", opacity: 0.3 }}>🎞️</div>
          <p>No movies match your search.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {filtered.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              index={index}
              addToWatchlist={addToWatchlist}
              isInWatchlist={!!(watchlist && watchlist.find((m) => m.title === movie.title))}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Movies;