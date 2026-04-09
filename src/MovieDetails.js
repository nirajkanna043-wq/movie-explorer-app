import React from "react";
import { useParams, Link } from "react-router-dom";

const movieData = [
  { id: 1, title: "Inception",       year: 2010, genre: "Sci-Fi",   runtime: "148 min", emoji: "🌀", desc: "A skilled thief is offered a chance at redemption if he can successfully perform inception — planting an idea inside a target's subconscious through layered dream worlds." },
  { id: 2, title: "Interstellar",    year: 2014, genre: "Sci-Fi",   runtime: "169 min", emoji: "🚀", desc: "When Earth becomes uninhabitable, a group of astronauts travels through a wormhole near Saturn in search of a new home for humanity, confronting the boundaries of time and space." },
  { id: 3, title: "Avengers",        year: 2012, genre: "Action",   runtime: "143 min", emoji: "⚡", desc: "Earth's mightiest heroes must assemble and work together to stop the malicious Loki and his alien army from enslaving humanity." },
  { id: 4, title: "The Dark Knight", year: 2008, genre: "Action",   runtime: "152 min", emoji: "🦇", desc: "With the help of allies, Batman sets out to dismantle the remaining criminal organizations in Gotham — but is faced with a brilliant, anarchic villain known as The Joker." },
  { id: 5, title: "Parasite",        year: 2019, genre: "Thriller", runtime: "132 min", emoji: "🎭", desc: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan." },
  { id: 6, title: "Dune",            year: 2021, genre: "Sci-Fi",   runtime: "155 min", emoji: "🏜️", desc: "A mythic and emotionally charged hero's journey as young Paul Atreides is thrust into an interstellar conflict over the most valuable resource in the universe." },
];

function MovieDetails({ addToWatchlist }) {
  const { id } = useParams();
  const movie = movieData.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="card" style={{ textAlign: "center", padding: "60px" }}>
        <div style={{ fontSize: "52px", marginBottom: "16px", opacity: 0.3 }}>🎞️</div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", letterSpacing: "2px", color: "var(--muted)" }}>
          Film Not Found
        </div>
        <Link to="/movies" style={{ textDecoration: "none", display: "inline-block", marginTop: "20px" }}>
          <button className="btn btn-ghost">← Back to Movies</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <Link to="/movies" className="back-link">
        ← Back to All Movies
      </Link>

      <div className="detail-layout">
        {/* Poster */}
        <div>
          <div className="detail-poster">{movie.emoji}</div>
        </div>

        {/* Info */}
        <div>
          <div className="detail-label">Now Showing</div>
          <div className="detail-title">{movie.title}</div>

          <div className="detail-badges">
            <span className="badge badge-gold">{movie.year}</span>
            {movie.genre   && <span className="badge badge-blue">{movie.genre}</span>}
            {movie.runtime && <span className="badge badge-gold">⏱ {movie.runtime}</span>}
          </div>

          <p className="detail-desc">{movie.desc}</p>

          <div className="detail-divider" />

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              className="btn btn-primary"
              onClick={() => addToWatchlist && addToWatchlist(movie)}
            >
              ❤️ Add to Watchlist
            </button>
            <Link to="/movies" style={{ textDecoration: "none" }}>
              <button className="btn btn-ghost">🎞️ All Movies</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;