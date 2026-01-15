import React, { useState } from "react";

export default function Challenge18Tabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabs = {
    Overview:
      "This is the Overview section. Here you can see general information.",
    Lessons: "This is the Lessons section. Browse through available lessons.",
    Reviews: "This is the Reviews section. Read what others have to say.",
  };

  return (
    <div>
      <h2>Tabs Component</h2>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {Object.keys(tabs).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 20px",
              backgroundColor: activeTab === tab ? "#007bff" : "#f0f0f0",
              color: activeTab === tab ? "white" : "black",
              border: "none",
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div style={{ padding: "20px", border: "1px solid #ccc" }}>
        {tabs[activeTab]}
      </div>
    </div>
  );
}
