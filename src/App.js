import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import { WeatherDashboard } from "./components/WeatherDashboard";

// const api = {
//   key: "0d5a410c0861d4bdecd06213d796cd25",
//   base: "https://api.openweathermap.org/data/2.5/",
// };

function App() {
  // const [search, setSearch] = useState("");
  // const [weather, setWeather] = useState({});
  // const handleSearch = () => {
  //   console.log("Search button is pressed");
  //   console.log(search);
  //   fetch(`${api.base}weather?q=${search}&units=metric&APPID=${api.key}`)
  //     .then((res) => res.json())
  //     .then((result) => {
  //       setWeather(result);
  //       console.log(result);
  //     });
  // };

  // return (
  //   <div className="App">
  //     <header className="App-header">
  //       {/* Header */}
  //       <h1>Weather App</h1>
  //       {/* Search bar */}

  //       <div>
  //         <input
  //           type="text"
  //           placeholder="Enter your city"
  //           onChange={(e) => setSearch(e.target.value)}
  //         />
  //         <button onClick={handleSearch}>Search</button>
  //       </div>

  //       {typeof weather.main != 'undefined' ? (
  //         <div>
  //           {/* Location */}
  //           <p>{weather.name}</p>

  //           {/* Temperature */}
  //           <p>{weather.main.temp}</p>

  //           {/* conditions (sunny) */}
  //           <p>{weather.weather[0].main}</p>
  //           <p>{weather.weather[0].description}</p>

  //         </div>
  //       ):("")}
        
  //     </header>  
  // </div>
  // );


  return(
    <div className="App">
      <WeatherDashboard/>
    </div>
  )
}

export default App;
