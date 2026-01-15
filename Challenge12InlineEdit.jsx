import React, { useState } from "react";

export default function Challenge12InlineEdit() {
  const [items, setItems] = useState([
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" },
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  const handleEdit = (id, name) => {
    setEditingId(id);
    setEditingValue(name);
  };

  const handleSave = () => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === editingId ? { ...item, name: editingValue } : item
      )
    );
    setEditingId(null);
    setEditingValue("");
  };

  return (
    <div>
      <h2>Inline Edit Item</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                />
                <button onClick={handleSave}>Save</button>
              </>
            ) : (
              <>
                {item.name}
                <button
                  onClick={() => handleEdit(item.id, item.name)}
                  style={{ marginLeft: "10px" }}
                >
                  Edit
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
