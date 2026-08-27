import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  async function getWeather() {
    if (city.trim() === "") return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

     const data = await response.json();

console.log(data);

if (response.ok === false) {
  alert(data.message);
  return;
}

      setWeather(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  }

  return (
    <div className="weather-page">
      <h1>Weather Information</h1>

     <div className="weather-search">
  <input
    type="text"
    placeholder="Enter city name"
    value={city}
    onChange={(e) => setCity(e.target.value)}
  />

  <button onClick={getWeather}>
    Get Weather
  </button>
</div>

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>

          <p><strong>Temperature:</strong> {weather.main.temp}°C</p>

          <p><strong>Weather:</strong> {weather.weather[0].main}</p>

          <p><strong>Humidity:</strong> {weather.main.humidity}%</p>

          <p><strong>Wind Speed:</strong> {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default Weather;