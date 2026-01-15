import React, { useState } from "react";

export default function Challenge10AddItem() {
  const [items, setItems] = useState([
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (inputValue.trim()) {
      const newItem = {
        id: items.length + 1,
        name: inputValue,
      };
      setItems([...items, newItem]);
      setInputValue("");
    }
  };

  return (
    <div>
      <h2>Add Item to List</h2>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter item name"
      />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
