import React, { useState } from "react";

export default function Challenge17Select() {
  const [level, setLevel] = useState("Beginner");

  return (
    <div>
      <h2>Select Level</h2>
      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
      <p>Selected Level: {level}</p>
    </div>
  );
}
