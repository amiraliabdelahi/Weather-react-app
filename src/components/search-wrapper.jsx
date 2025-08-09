import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"

export const SearchWrapper = ({ searchingWeather }) => {
  const [value,setValue] = useState("")
  return (
    <div className="search-container">
      <input placeholder="Find a place..." type="text" value={value} onChange={(e) => setValue(e.target.value)}/>
      <button onClick={() => searchingWeather(value)}><FontAwesomeIcon icon={faSearch} size="lg" color="white"/></button>
    </div>
  )
}
