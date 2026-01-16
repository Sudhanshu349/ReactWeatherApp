import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import History from "./components/History";

const API_KEY = "b213e5c992a74562a07162625260501";
const MAX_HISTORY = 5;
const REFRESH_INTERVAL = 30 * 60 * 1000;

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("weatherHistory")) || []
  );
  const [error, setError] = useState("Detecting your location…");
  const [lastQuery, setLastQuery] = useState(null);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      pos => fetchWeather(`${pos.coords.latitude},${pos.coords.longitude}`, false),
      loadFallback
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (lastQuery) fetchWeather(lastQuery, false);
    }, REFRESH_INTERVAL);
    return () => clearInterval(timer);
  }, [lastQuery]);

  function loadFallback() {
    if (history.length) fetchWeather(history[0], false);
    else setError("Search a city to see the weather");
  }

  async function fetchWeather(query = city, save = true) {
    if (!query) return;

    setLastQuery(query);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(
          query
        )}&days=7`
      );
      const data = await res.json();
      if (data.error) throw new Error();

      setWeather(data);
      setForecast(data.forecast.forecastday);
      setCity("");
      setError("");

      applyBackground(data);
      showSun(data);

      if (save) saveHistory(data.location.name);
    } catch {
      setError("Unable to fetch weather");
    }
  }

  function saveHistory(city) {
    const updated = [city, ...history.filter(c => c !== city)].slice(0, MAX_HISTORY);
    setHistory(updated);
    localStorage.setItem("weatherHistory", JSON.stringify(updated));
  }

  function applyBackground(data) {
    document.body.className = "";
    const text = data.current.condition.text.toLowerCase();
    if (text.includes("rain")) document.body.classList.add("rain");
    else if (text.includes("cloud")) document.body.classList.add("cloudy");
    else if (data.current.is_day) document.body.classList.add("clear-day");
    else document.body.classList.add("clear-night");
  }

  function showSun(data) {
    let sun = document.querySelector(".sun");
    if (!sun) {
      sun = document.createElement("div");
      sun.className = "sun";
      document.querySelector(".app").prepend(sun);
    }
    sun.style.display = data.current.is_day ? "block" : "none";
  }

  return (
    <div className="app glass">
      <h2 className="title">Weather</h2>

      <SearchBar
        value={city}
        onChange={setCity}
        onSearch={() => fetchWeather()}
      />

      <p>{error}</p>

      <History history={history} onSelect={fetchWeather} />
      <WeatherCard weather={weather} />
      <Forecast forecast={forecast} />
    </div>
  );
}
