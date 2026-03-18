import { useState, useEffect } from 'react'
import axios from 'axios'
const api_key = import.meta.env.VITE_SOME_KEY

const Weather = ({lat, lng}) => {
  const [weather, setWeather] = useState(null)
  useEffect(() => {
    axios
    .get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&units=metric&appid=${api_key}`)
    .then(response => {
      setWeather(response.data);
    })
  },[])
  
  if (!weather) return <p>Page is loading</p>
  
  return(
    <div>
      <h2>Weather in {weather.name}</h2>
      <p>Temperature {weather.main.temp} celsius</p>
      <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}/>
      <p>Wind {weather.wind.speed} m/s</p>
    </div>
  )

}


const Country = ({country}) => {
  return(
    <div>
      <h1>{country.name.common}</h1>
      <p>{country.capital}</p>
      <p>Area {country.area}</p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map(l => <li key={l}>{l}</li>)}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt}/>
      <Weather lat={country.latlng[0]} lng={country.latlng[1]}/>
    </div>
  )
}

function App() {
  const [value, setValue] = useState("");
  const [countries, setCountries] = useState([])

  useEffect(() => {
    axios
    .get("https://studies.cs.helsinki.fi/restcountries/api/all")
    .then(response => {
      setCountries(response.data)
    })
  }, [])

  const handleChange = (event) => {
    setValue(event.target.value)
  }

  const filteredResult = () => {

    if (value === '') return null

    if(filtered.length > 10) return <p>Too many results </p>

    if(filtered.length > 1) {
      return(
        <div>
          {filtered.map(country => 
          <p key={country.ccn3}>{country.name.common}<button onClick={() => setValue(country.name.common)}>Show</button></p>
          )}
        </div>
      )
    }

    if(filtered.length === 1) return <Country country={filtered[0]} />

  }

  const filtered = countries.filter(country => country.name.common.toLowerCase().includes(value.toLowerCase()))

  return (
    <>
      Search for country: <input type="search" value={value} onChange={handleChange}/>
      {filteredResult()}
    </>
  )
}

export default App
