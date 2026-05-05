import { useState, useEffect } from "react";
import "./WeatherDashboard.css";

const API_KEY = "0d5a410c0861d4bdecd06213d796cd25";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const WeatherDashboard = () => {
  const [citySearch, setCitySearch] = useState("Hyderabad");
  const [inputVal, setInputVal] = useState("Hyderabad"); // what the user is typing as the input value
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!citySearch) return;
    let cancelled = false;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `${BASE_URL}?q=${citySearch}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) {
          if (res.status === 404) throw new Error("City not Found");
          throw new Error("Unable to fetch data");
        }
        const data = await res.json();
        if (!cancelled) {
          setWeather({
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed * 3.6),
            condition: data.weather[0].description,
            icon: data.weather[0].icon,
            country: data.sys.country,
          });
        }
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };
    fetchWeather();
    return () => {
      cancelled = true;
    };
  }, [citySearch]);

  useEffect(() => {
    if (weather) {
      document.title = `${weather.temperature} °C in ${citySearch}`;
    }
    return () => {
      document.title = "Weather Dashboard";
    };
  }, [weather, citySearch]);

  useEffect(() => {
    if (!inputVal.trim()) {
      setError(null);
      return;
    }
    if (inputVal.trim().length < 3) return;

    const timer = setTimeout(() => setCitySearch(inputVal.trim()), 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [inputVal]);

  // const weatherData = {
  //     temperature: null,
  //     condition: null,
  //     humidity: null,
  //     windSpeed: null,
  //     feelsLike: null,
  //     icon: null,
  // };

  const handleSearch = () => {
    setCitySearch(inputVal.trim());
  };
  if (loading) return <p>Loading weather data...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="dashboard">
      {/* searchbar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Enter city name..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
        />
        <button onClick={handleSearch}>Get Weather</button>
      </div>

      {/* Weather card */}
      <div className="weather-card">
        <h2 className="city-name">
          {citySearch}, {weather?.country}
        </h2>
        <p>
          {" "}
          {new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <div className="temp-row">
          <div>
            <span className="temperature">
              {weather?.temperature !== null
                ? `${weather?.temperature}°C`
                : "--°C"}
            </span>
            <p className="condition">
              {weather?.condition ?? "Fetching condition"}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${weather?.icon}@2x.png`}
              alt={weather?.condition}
            />
            
          </div>
          <span className="icon"> {weather?.icon ?? "🌥️"}</span>
        </div>
        <div className=" metric-grid">
          <div className="metric">
            <span className="label">Humidity: </span>
            <span className="value">
              {" "}
              {weather?.humidity !== null ? `${weather?.humidity} %` : "--%"}
            </span>
          </div>
          <div className="metric">
            <span className="label">Wind Speed:</span>
            <span className="value">
              {" "}
              {weather?.windSpeed !== null
                ? `${weather?.windSpeed} km/h`
                : "--km/h"}
            </span>
          </div>
          <div className="metric">
            <span className="label">Feels Like: </span>
            <span className="value">
              {weather?.feelsLike !== null
                ? `${weather?.feelsLike} °C`
                : "--°C"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
