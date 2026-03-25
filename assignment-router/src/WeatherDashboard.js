import React, { useState } from "react";

function WeatherDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");

  const getWeather = () => {
    if (!city) return;
    setWeather(`🌤 Weather in ${city}: 28°C, Clear Sky`);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #89f7fe, #66a6ff)"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "15px",
        textAlign: "center"
      }}>
        <h1>🌦 Weather Dashboard</h1>

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: "10px", margin: "10px" }}
        />

        <button onClick={getWeather} style={{
          padding: "10px 20px",
          background: "#2196F3",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}>
          Get Weather
        </button>

        <p style={{ marginTop: "20px" }}>{weather}</p>
      </div>
    </div>
  );
}

export default WeatherDashboard;