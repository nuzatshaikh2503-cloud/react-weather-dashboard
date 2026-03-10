import React from "react";

const Weather = ({ data }) => {
  if (!data) {
  return (
    <div id="weatherBox">
      <p>Search for a city or country to see the weather</p>
    </div>
  );
}

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      marginTop: "10px",
      borderRadius: "8px",
      width: "300px"
    }}>
      <h2>{data.city}</h2>
      <p>Temperature: {data.temp}°C</p>
      <p>Condition: {data.condition}</p>
      <p>Humidity: {data.humidity}%</p>
      <p>Wind Speed: {data.windSpeed} m/s</p>
      <p><b>AI Suggestion:</b> {data.suggestion}</p>
    </div>
  );
};

export default Weather;