import React from "react";

function UserCard({ name, title }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h2>{name}</h2>
      <p>{title}</p>
    </div>
  );
}

export default function Challenge02UserCard() {
  return (
    <div>
      <UserCard name="John Doe" title="Software Engineer" />
      <UserCard name="Jane Smith" title="Product Manager" />
    </div>
  );
}
