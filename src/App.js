import React, { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";

import Home from "./Home";
import Movies from "./Movies";
import Watchlist from "./Watchlist";
import MovieDetails from "./MovieDetails";
import About from "./About";

function App() {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = (movie) => {
    if (!movie || !movie.title) return;
    if (!watchlist.find((m) => m.title === movie.title)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  const removeFromWatchlist = (title) => {
    setWatchlist(watchlist.filter((m) => m.title !== title));
  };

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="brand">
            <div className="brand-icon">🎬</div>
            <div>
              <div className="title">MOVIE <span>EXPLORER</span></div>
              <div className="title-sub">Discover · Collect · Watch</div>
            </div>
          </div>

          <nav className="navbar">
            <NavLink to="/" end className="nav-link">Home</NavLink>
            <NavLink to="/movies" className="nav-link">Movies</NavLink>
            <NavLink to="/watchlist" className="nav-link">
              ❤️ Watchlist{watchlist.length > 0 ? ` (${watchlist.length})` : ""}
            </NavLink>
            <NavLink to="/about" className="nav-link">About</NavLink>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/movies"
            element={<Movies addToWatchlist={addToWatchlist} watchlist={watchlist} />}
          />
          <Route
            path="/watchlist"
            element={
              <Watchlist
                watchlist={watchlist}
                addToWatchlist={addToWatchlist}
                removeFromWatchlist={removeFromWatchlist}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={<MovieDetails addToWatchlist={addToWatchlist} />}
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;