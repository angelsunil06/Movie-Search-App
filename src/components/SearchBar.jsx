import { useState, useEffect } from "react";

function SearchBar({ searchMovies }) {
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    searchMovies(search);
  };
  useEffect(() => {
  searchMovies("superman");
}, []);

  return (
    <form onSubmit={handleSubmit} className="search">
      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button type="submit" disabled={!search.trim()}>
        Search
      </button>
    </form>
  );
}

export default SearchBar;