import React, { useState } from "react";

export default function Challenge06ShowHide() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow((v) => !v)}>Show/Hide</button>
      {show && <p>This is a paragraph that can be shown or hidden.</p>}
    </div>
  );
}
