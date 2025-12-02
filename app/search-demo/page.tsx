"use client";

import { useState } from "react";

export default function SearchDemoPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  async function handleSearch() {
    if (!query.trim()) return;

    setLoading(true);
    setResults([]);

    const res = await fetch("/api/search", {
      method: "POST",
      body: JSON.stringify({ query }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    setLoading(false);

    setResults(data.results || []);
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Azure Cognitive Search Demo</h1>

      <input
        type="text"
        className="border p-2 w-full mb-4"
        placeholder="Search careers, mentors, roadmaps..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        onClick={handleSearch}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        {loading ? "Searching..." : "Search"}
      </button>

      <div className="mt-6 space-y-4">
        {results.map((r) => (
          <div
            key={r.id}
            className="border p-4 rounded bg-gray-100 shadow-sm"
          >
            <h2 className="text-xl font-semibold">{r.title}</h2>
            <p className="text-sm text-gray-600">{r.category}</p>
            <p className="mt-2">{r.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
