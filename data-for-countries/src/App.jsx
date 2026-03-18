import { useState, useEffect } from 'react'
import axios from 'axios'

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
      console.log(filtered)
      return(
        <div>
          {filtered.map(country => 
          <p key={country.ccn3}>{country.name.common}<button>Show</button></p>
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
