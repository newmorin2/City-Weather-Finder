import { useEffect, useState } from "react"
import WeatherSearch from "./WeatherSearch"
import WeatherDetails from "./WeatherDetails"

function WeatherList(){
    const [city,setCity] = useState([])
    const [selectedCity,setSelectedCity] = useState(null)
    const [error,setError] = useState('')
    const [loading,setLoading] = useState(false)
    const [search,setSearch] = useState('')

    useEffect(()=>{
        if (!search.trim()) {
            setCity([])
            setLoading(false)
            return
        }
        setLoading(true)

        async function fetchCity() {
            setError('')
            try{
                const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}&count=10&language=en&format=json`)

                if(!response.ok){
                    throw new Error('Could not fetch city')
                }

                const data = await response.json()
                setCity(data.results || [])

            }catch(error){
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }
        fetchCity()
    },[search])

    return(
        <div className="container py-4">
            <h2 className="fw-bold text-primary text-center">City Weather Finder</h2>

            <WeatherSearch search={search} setSearchWeather={setSearch} />

            {error && <p className="text-danger">{error}</p>}
            {loading && <p>Loading city...</p>}

            <div className="row g-4">
                {city.map((cit)=>(
                    <div className="col-12 col-sm-6 col-md-6">
                        <div className="card h-100 mb-4 shadow-sm p-2">
                            <h5>{cit.name}</h5>
                            <h6 className="text-muted">Country: {cit.country}</h6>
                            <h6 className="text-muted">Latitude: {cit.latitude}</h6>
                            <h6 className="text-muted">Longitude: {cit.longitude}</h6>
                            <button className="btn btn-outline-primary" onClick={()=>setSelectedCity(cit)}>View Weather</button>
                        </div>
                    </div>
                ))}
            </div>
            {selectedCity && (
                <WeatherDetails selectedCity={selectedCity}/>
            )}
        </div>
    )
}
export default WeatherList