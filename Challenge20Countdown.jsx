import React, { useState, useEffect } from "react";

export default function Challenge20Countdown() {
  const [count, setCount] = useState(10);

  useEffect(() => {
    if (count > 0) {
      const id = setInterval(() => {
        setCount((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(id);
    }
  }, [count]);

  return (
    <div>
      <h2>Countdown Timer</h2>
      <h1>{count}</h1>
      {count === 0 && <p>Time's up!</p>}
    </div>
  );
}
