import React from 'react';

export default function SearchBar({ query, setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search by name or class"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
