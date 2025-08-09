import notFound from "../assets/404.png"
export const Weather = ({ weather }) => {
  let weatherTemp = String(weather.temperature).slice(0,2)
  return (
    <div className="weather-info">
        <img src={weather.icon ?? notFound} alt="" />
        <div>
          <h1>{weatherTemp}°C</h1>
          <p>{weather.location}</p>
        </div>
    </div>
  )
}
