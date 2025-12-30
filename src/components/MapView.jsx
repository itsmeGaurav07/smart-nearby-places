import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

/* 🔧 Fix default marker icon issue */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* 🚀 Fly-to animation component */
function FlyToPlace({ place }) {
  const map = useMap();

  React.useEffect(() => {
    if (place) {
      map.flyTo([place.lat, place.lng], 14, {
        duration: 1.2,
      });
    }
  }, [place, map]);

  return null;
}

/* 🗺️ Main Map View */
function MapView({ places, userLocation, activePlaceId }) {
  const center = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [17.385, 78.4867]; // fallback (Hyderabad)

  const activePlace = places.find((p) => p.id === activePlaceId);

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{
        height: "420px",
        width: "100%",
        borderRadius: "16px",
        marginTop: "20px",
      }}
    >
      {/* 🧭 Map tiles */}
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 📍 User location marker */}
      {userLocation && (
        <CircleMarker
          center={[userLocation.lat, userLocation.lng]}
          radius={8}
          pathOptions={{ color: "blue" }}
        >
          <Popup>You are here</Popup>
        </CircleMarker>
      )}

      {/* 📌 Place markers */}
      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.lat, place.lng]}
          opacity={activePlaceId === place.id ? 1 : 0.5}
        >
          <Popup>
            <strong>{place.name}</strong>
            <br />
            ⭐ {place.rating}
            <br />
            📍 {place.distance.toFixed(2)} km
          </Popup>
        </Marker>
      ))}

      {/* ✨ Fly to active place */}
      {activePlace && <FlyToPlace place={activePlace} />}
    </MapContainer>
  );
}

export default MapView;
