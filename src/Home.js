import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="card hero">
      {/* Film-strip reel decoration */}
      <div className="hero-reel">
        {[...Array(7)].map((_, i) => <div key={i} className="reel-hole" />)}
      </div>

      <span className="hero-eyebrow">Now Showing</span>

      <h2>
        Your Personal<br />
        <em>Cinema Hub</em>
      </h2>

      <p>
        Explore handpicked films, dive into movie details, and curate
        your perfect watchlist — all from one place.
      </p>

      <div className="hero-ctas">
        <Link to="/movies" className="btn btn-primary" style={{ textDecoration: "none" }}>
          🎞️ Browse Movies
        </Link>
        <Link to="/watchlist" className="btn btn-ghost" style={{ textDecoration: "none" }}>
          ❤️ My Watchlist
        </Link>
      </div>

      <div className="hero-tags">
        <span className="hero-tag">🔍 Search & Filter</span>
        <span className="hero-tag">🎭 Movie Details</span>
        <span className="hero-tag">❤️ Personal Watchlist</span>
        <span className="hero-tag">✏️ Add Custom Titles</span>
      </div>
    </div>
  );
}

export default Home;