import { faWater, faWind } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export const WeatherFooter = ({ weather }) => {
  return (
    <footer className="more-info">
        <div>
          <FontAwesomeIcon size="xl" icon={faWind} />
          <p>{weather.windSpeed}Km/h<br/>Wind Speed</p>
        </div>
        <div>
          <FontAwesomeIcon size="xl" icon={faWater} />
          <p>{weather.humidity}%<br/>Humidity</p>
        </div>
      </footer>
  )
}
