# smart-nearby-places
Smart Nearby Places Recommender using React &amp; OpenStreetMap
🌍 Smart Nearby Places Recommender

A React-based web application that recommends nearby places based on the **user’s mood, location, and distance radius**, displayed on an interactive map.

---

## 🚀 Project Overview

**Smart Nearby Places Recommender** helps users discover places around them by selecting a mood such as:
- 💼 Work
- ❤️ Date
- 🍔 Quick Bite
- 💸 Budget

The app uses the user’s **current location**, calculates distances, and shows nearby places on an **OpenStreetMap** powered map.

---

## ✨ Features

- 📍 Live user location using **Geolocation API**
- 🗺️ Interactive map using **OpenStreetMap + Leaflet**
- 🎯 Mood-based place filtering
- 📏 Distance calculation using **Haversine formula**
- 🔍 Search places by name
- 📐 Radius filter (2 km / 5 km / 10 km)
- 🌙 Dark mode toggle
- 🧩 Clean component-based React architecture

---

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Maps:** OpenStreetMap, Leaflet, React-Leaflet
- **Language:** JavaScript (ES6)
- **Styling:** CSS
- **APIs:** Browser Geolocation API

---

## 📁 Project Structure

smart-nearby-places/
├── public/
├── src/
│ ├── components/
│ │ ├── MapView.jsx
│ │ ├── MoodSelector.jsx
│ │ └── PlaceCard.jsx
│ ├── data/
│ │ └── places.js
│ ├── utils/
│ │ └── distance.js
│ ├── App.js
│ ├── index.js
│ └── App.css
├── package.json
├── package-lock.json
├── .gitignore
└── README.md


---

## 🧠 How It Works

1. User selects a **mood**
2. App fetches the **current location**
3. Places are filtered based on:
   - Mood
   - Distance from user
   - Selected radius
4. Results are:
   - Shown on the map
   - Displayed as cards with name, rating, and distance

---

## ▶️ How to Run Locally

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Steps



👨‍💻 Author
Gaurav Sai
B.Tech ECE
Aspiring Full Stack & VLSI Engineer
