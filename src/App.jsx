import React, { useState, useEffect } from "react";
import SearchBar from "./component/SearchBar.jsx";
import Weather from "./component/Weather.jsx";
import "./styles.css";

// Firebase imports
import { db } from "./firebase/config.js";
import { collection, addDoc, getDocs } from "firebase/firestore";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  // Load search history from Firestore
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const snapshot = await getDocs(collection(db, "searchHistory"));
        const history = snapshot.docs.map(doc => doc.data().city);
        setSearchHistory(history.reverse());
      } catch (err) {
        console.error("Error fetching history:", err);
      }
    };
    fetchHistory();
  }, []);

  // Fetch weather data
  const handleSearch = async (city) => {
    if (!city) return;

    try {
     const API_KEY = process.env.REACT_APP_WEATHER_KEY;

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);
      const data = await response.json();
      if (data.cod !== 200) throw new Error(data.message);

      const weatherMain = data.weather[0].main;
      let suggestion = "";
      if (weatherMain === "Rain") suggestion = "☔ Carry an umbrella";
      else if (data.main.temp > 35) suggestion = "🥵 Very hot! Stay hydrated";
      else if (weatherMain === "Clouds") suggestion = "🌥️ Pleasant cloudy weather";
      else suggestion = "😊 Weather looks good today";

      const weather = {
        city: `${data.name}, ${data.sys.country}`,
        temp: data.main.temp,
        condition: weatherMain,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        suggestion,
      };

      setWeatherData(weather);

      // Save search to Firestore
      await addDoc(collection(db, "searchHistory"), { city });
      setSearchHistory(prev => [city, ...prev.filter(c => c !== city)]);

    } catch (err) {
      console.error(err);
      setWeatherData({ city: "Error", temp: "-", condition: err.message, humidity: "-", windSpeed: "-", suggestion: "-" });
    }
  };

  return (
     <div className="container">
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🌏 AI Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      <Weather data={weatherData} />

      {searchHistory.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Search History</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {searchHistory.map((city, index) => (
              <li
                key={index}
                onClick={() => handleSearch(city)}
                style={{ cursor: "pointer", color: "green", margin: "5px 0" }}
              >
                {city}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </div>
  );
}

export default App;