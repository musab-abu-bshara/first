import React, { useState } from "react";

export default function Challenge23Sorting() {
  const initialItems = [
    { id: 1, name: "Laptop", price: 999 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 75 },
    { id: 4, name: "Monitor", price: 299 },
  ];

  const [items, setItems] = useState(initialItems);
  const [sortOrder, setSortOrder] = useState("asc");

  const handleSort = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    const sortedItems = [...items].sort((a, b) => {
      if (newOrder === "asc") {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
    setItems(sortedItems);
    setSortOrder(newOrder);
  };

  return (
    <div>
      <h2>Sorting List</h2>
      <button onClick={handleSort}>
        Sort by Price ({sortOrder === "asc" ? "Ascending" : "Descending"})
      </button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
