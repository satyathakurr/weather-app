import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("Kolkata");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "4be601c020c1dbd3cbdc68396fe280bb";

  const fetchWeather = async (cityName) => {
    try {
      setError("");

      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`
      );

      setWeather(res.data);
    } catch (err) {
      setWeather(null);
      setError("City not found");
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  return (
    <div className="app">
      <div className="card">

        <h1 className="title">🌤 Weather Forecast</h1>

        <div className="search">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
          />
          <button onClick={() => fetchWeather(city)}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-box">
            <h2>{weather.name}, {weather.sys.country}</h2>

            <h1 className="temp">{weather.main.temp}°C</h1>

            <p className="desc">
              {weather.weather[0].description}
            </p>

            <div className="details">
              <div>
                <p>💧 Humidity</p>
                <h3>{weather.main.humidity}%</h3>
              </div>

              <div>
                <p>🌬 Wind</p>
                <h3>{weather.wind.speed} m/s</h3>
              </div>

              <div>
                <p>🌡 Feels Like</p>
                <h3>{weather.main.feels_like}°C</h3>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;