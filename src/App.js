import React, { useState } from "react";
import Weather from "./components/Weather";
import SearchBar from "./components/SearchBar";
import Favorites from "./components/Favorites";
import "./styles.css"; // optional for styling

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [favorites, setFavorites] = useState(["London", "Paris", "Tokyo"]);

  const handleSearch = (city) => {
    // MOCK DATA for now
    const mockData = {
      city: city,
      temp: Math.floor(Math.random() * 35), // Random temperature
      condition: ["Sunny", "Cloudy", "Rainy"][Math.floor(Math.random() * 3)]
    };

    setWeatherData(mockData);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      <Weather data={weatherData} />
      <Favorites favorites={favorites} onSelect={handleSearch} />
    </div>
  );
}

export default App;