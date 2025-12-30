import { useState } from "react";

const moods = [
  { id: "work", label: "Work 💻" },
  { id: "date", label: "Date ❤️" },
  { id: "quick", label: "Quick Bite 🍔" },
  { id: "budget", label: "Budget 💸" },
];

function MoodSelector({ onSelect }) {
  const [active, setActive] = useState(null);

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Select your mood</h3>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {moods.map((m) => (
          <button
            key={m.id}
            onClick={() => {
              setActive(m.id);
              onSelect(m.id);
            }}
            style={{
              padding: "12px 18px",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              background: active === m.id ? "#2563eb" : "#e5e7eb",
              color: active === m.id ? "#fff" : "#000",
              transition: "0.2s",
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;
