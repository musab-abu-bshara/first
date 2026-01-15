import React, { useState } from "react";

export default function Challenge14CharacterCounter() {
  const [value, setValue] = useState("");

  return (
    <div>
      <h2>Input Character Counter</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something..."
      />
      <p>Characters: {value.length}</p>
    </div>
  );
}
