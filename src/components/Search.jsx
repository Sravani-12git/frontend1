import { useState } from "react";

function Search() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    alert(`Searching for: ${query}`);
  };

  return (
    <div className="card">
      <h2>AI Academic Search</h2>

      <input
        type="text"
        placeholder="Search students weak in mathematics"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default Search;