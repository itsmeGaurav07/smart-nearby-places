import PlaceCard from "./components/PlaceCard";
import { useEffect, useState } from "react";
import MoodSelector from "./components/MoodSelector";
import MapView from "./components/MapView";
import places from "./data/places";
import { getDistanceKm } from "./utils/distance";




// 2️⃣ App component
function App() {

  // 3️⃣ states
  const [mood, setMood] = useState("work");
  const [userLocation, setUserLocation] = useState(null);
  const [activePlaceId, setActivePlaceId] = useState(null);
  const [radiusKm, setRadiusKm] = useState(5); // default 5km
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);



  // 4️⃣ effects
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setUserLocation({ lat: 17.385, lng: 78.4867 });
      }
    );
  }, []);


  const calculateScore = (place) => {
  let score = 0;

  // 1️⃣ Distance score (closer = higher score)
  if (place.distance !== null) {
    score += Math.max(0, 50 - place.distance * 5);
  }

  // 2️⃣ Rating score
  score += place.rating * 10;

  // 3️⃣ Mood relevance bonus
  if (place.type === mood) {
    score += 20;
  }

  // 4️⃣ Search relevance bonus
  if (
    search &&
    place.name.toLowerCase().includes(search.toLowerCase())
  ) {
    score += 15;
  }

  return score;
};

  

  // 🔥 5️⃣ CREATE filtered HERE (THIS IS YOUR QUESTION)
 const filtered =
  mood && userLocation
    ? places
        .filter((p) => p.type === mood)
        .map((p) => {
          const distance = getDistanceKm(
            userLocation.lat,
            userLocation.lng,
            p.lat,
            p.lng
          );
          return { ...p, distance };
        })
        .sort((a, b) => a.distance - b.distance)
    : [];
    console.log("PLACES:", places);
    console.log("FILTERED:", filtered);






  // 6️⃣ return JSX
  console.log("Filtered places:", filtered);
  return (
    <div
  style={{
    padding: "20px",
    minHeight: "100vh",
    background: darkMode ? "#111827" : "#ffffff",
    color: darkMode ? "#f9fafb" : "#111827",
    transition: "all 0.3s ease",
  }}>
  <></>

      <h2>Smart Nearby Places Recommender</h2>

      
      <MoodSelector onSelect={setMood} />
      {/* 🔍 Search Bar */}
<input
  type="text"
  placeholder="Search places..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    maxWidth: "320px",
    padding: "10px 14px",
    margin: "10px 0 20px 0",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontSize: "14px",
  }}
/> 
<button
  onClick={() => setDarkMode(!darkMode)}
  style={{
    position: "fixed",
    top: "16px",
    right: "16px",
    padding: "8px 14px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    background: darkMode ? "#e5e7eb" : "#111827",
    color: darkMode ? "#111827" : "#ffffff",
    zIndex: 1000,
  }}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>
<div
  style={{
    padding: "16px",
    minHeight: "100vh",
    background: darkMode ? "#111827" : "#ffffff",
    color: darkMode ? "#f9fafb" : "#111827",
  }}
>
  {/* Header */}
  <h2 style={{ textAlign: "center", marginBottom: "12px" }}>
    Smart Nearby Places
  </h2>

  {/* Controls */}
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      marginBottom: "14px",
    }}
  >
    
    {/* Radius buttons */}
    <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
      {[2, 5, 10].map((r) => (
        <button
          key={r}
          onClick={() => setRadiusKm(r)}
          style={{
            padding: "6px 12px",
            borderRadius: "999px",
            border: "none",
            fontSize: "13px",
            background: radiusKm === r ? "#2563eb" : "#e5e7eb",
            color: radiusKm === r ? "#fff" : "#000",
          }}
        >
          {r} km
        </button>
      ))}
    </div>

    {/* Search */}
    <input
      type="text"
      placeholder="Search places..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "10px",
        borderRadius: "12px",
        border: "1px solid #ccc",
        fontSize: "14px",
      }}
    />
  </div>

  {/* Map */}
  <div style={{ marginBottom: "16px" }}>
    <MapView
      places={filtered}
      userLocation={userLocation}
      activePlaceId={activePlaceId}
    />
  </div>

  {/* Cards */}
  <div>
    {filtered.map((place) => (
      <PlaceCard
        key={place.id}
        place={place}
        darkMode={darkMode}
        onHover={() => setActivePlaceId(place.id)}
        onLeave={() => setActivePlaceId(null)}
      />
    ))}
  </div>
</div>




<div style={{ marginTop: "20px" }}>
  {filtered.map((place) => (
    <PlaceCard key={place.id} place={place} />
  ))}
</div>

    </div>
  );
}

export default App;
