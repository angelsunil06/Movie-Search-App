import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(true);

  const searchMovies = async (movieName) => {
    if (!movieName.trim()) return;

    setLoading(true);
    setSearched(true);

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=6ee03ecb&s=${movieName}`
    );

    const data = await res.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <SearchBar searchMovies={searchMovies} />

      {loading && <p>Loading...</p>}

      {!loading && searched && movies.length === 0 && (
        <p>No movies found.</p>
      )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;