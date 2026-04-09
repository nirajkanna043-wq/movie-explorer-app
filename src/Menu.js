import React from "react";
import MovieCard from "./MovieCard";

const movieData = [
  { id: 1, title: "Inception", year: 2010 },
  { id: 2, title: "Interstellar", year: 2014 },
  { id: 3, title: "Avengers", year: 2012 }
];

function Movies({ addToWatchlist }) {
  return (
    <div className="card">
      <h2>Movies</h2>

      {movieData.map((movie) => (
        <MovieCard key={movie.id} movie={movie} addToWatchlist={addToWatchlist} />
      ))}
    </div>
  );
}

export default Movies;