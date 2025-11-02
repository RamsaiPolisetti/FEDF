import React, { useState } from "react";

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState("");
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Explore, Learn, and Share Knowledge</h2>
        <p>Access curated educational resources from experts.</p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search resources..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={() => onSearch(query)}>Search</button>
        </div>
      </div>
    </section>
  );
}
