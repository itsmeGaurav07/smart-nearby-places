import React from "react";

function PlaceCard({ place }) {
  return (
    <div
      style={{
        padding: "14px",
        borderRadius: "12px",
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        marginBottom: "12px",
      }}
    >
      <h3 style={{ margin: 0 }}>{place.name}</h3>

      <p style={{ margin: "6px 0", color: "#555" }}>
        ⭐ {place.rating}
      </p>

      {/* ✅ SAFE distance rendering */}
      {place.distance !== undefined && (
        <p style={{ margin: "6px 0", color: "#777" }}>
          📍 {place.distance.toFixed(2)} km away
        </p>
      )}
    </div>
  );
}

export default PlaceCard;
