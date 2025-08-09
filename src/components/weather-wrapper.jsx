import { Weather } from "./weather-body";
import { SearchWrapper } from "./search-wrapper";
import { WeatherFooter } from "./weather-footer";
import { useEffect, useState } from "react";
import clearIcon from "../assets/clear.png"
import cloudIcon from "../assets/cloud.png"
import rainIcon from "../assets/rain.png"
import snowIcon from "../assets/snow.png"

export const WeatherWrapper = () => {
  const [weather,setWeather] = useState({})
  const [isLoading,setIsLoading] = useState(false)
  const searchingWeather = async (cityname) => {
    if(cityname == "") return alert("Write Somewhere.")
    const apiKey = "a33b69566186245ad105831fda071365" 
    setIsLoading(true)
    const data = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityname ?? "London"}&appid=${apiKey}`
    )
      .then((res) => res.json())
      .catch((err) => console.log(err))
      .finally(() => {
      })
      const iconsList = {
        "01d":clearIcon,
        "01n":clearIcon,
        "02d":cloudIcon,
        "02n":cloudIcon,
        "03d":cloudIcon,
        "03n":cloudIcon,
        "09d":rainIcon,
        "09n":rainIcon,
        "010d":rainIcon,
        "010n":rainIcon,
        "013d":snowIcon,
        "013n":snowIcon,
      }
      let icon = iconsList[data.weather[0].icon] || clearIcon
      console.log(data)
      setWeather({
        humidity:data.main.humidity,
        windSpeed:data.wind.speed,
        temperature:Math.floor(data.main.temp),
        location:data.name,
        icon
      })
      setIsLoading(false)
  };
  useEffect(() => {
    searchingWeather()
  }, []);
  return (
    <div className="container">
      <SearchWrapper searchingWeather={searchingWeather} />
      {isLoading && <div className="loadingOverly">
        <div className="spinner"></div>
      </div>}

      {!isLoading && <div className="">
        <Weather weather={weather}/>
        <WeatherFooter weather={weather} />
      </div>}
    </div>
  );
};
