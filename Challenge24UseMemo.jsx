import React, { useState, useMemo } from "react";

export default function Challenge24UseMemo() {
  const largeList = Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
  }));

  const [items] = useState(largeList);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    console.log("Filtering items...");
    return items.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  return (
    <div>
      <h2>useMemo Performance</h2>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Found: {filteredItems.length} items</p>
      <ul style={{ maxHeight: "300px", overflow: "auto" }}>
        {filteredItems.slice(0, 50).map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      <p style={{ fontSize: "12px", color: "#666" }}>
        (Showing first 50 results. Check console to see memoization in action.)
      </p>
    </div>
  );
}
