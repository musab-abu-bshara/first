import React, { useState } from "react";

export default function Challenge08FilteredList() {
  const allItems = [
    { id: 1, name: "Laptop", available: true },
    { id: 2, name: "Mouse", available: false },
    { id: 3, name: "Keyboard", available: true },
    { id: 4, name: "Monitor", available: false },
    { id: 5, name: "Headphones", available: true },
  ];

  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  const displayItems = showOnlyAvailable
    ? allItems.filter((i) => i.available)
    : allItems;

  return (
    <div>
      <h2>Items List</h2>
      <button onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}>
        {showOnlyAvailable ? "Show All" : "Show Available"}
      </button>
      <ul>
        {displayItems.map((item) => (
          <li key={item.id}>
            {item.name} - {item.available ? "Available" : "Not Available"}
          </li>
        ))}
      </ul>
    </div>
  );
}
