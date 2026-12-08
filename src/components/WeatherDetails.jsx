import { useEffect, useState } from "react"

function WeatherDetails({selectedCity}){
    const [error,setError] = useState('')
    const [loading,setLoading] = useState(true)
    const [weather,setWeather] = useState(null)

    useEffect(()=>{
        alert('Scroll to bottom to view weather details')
        async function fetchWeather() {
            try{
                const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`)

                if(!response.ok){
                    throw new Error('Could not fetch weather')
                }

                const data = await response.json()
                setWeather(data.current)

            }catch(error){
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }
        fetchWeather()
    },[selectedCity])

    return(
        <div className="container py-4">
            {error && <p className="text-danger">{error}</p>}
            {loading && <p>Loading weather</p>}

            {weather && (
                <div className="col-12 col-sm-6 col-md-6">
                    <div className="card h-100 shadow-sm p-2">
                        <h5>{weather.name}</h5>
                        <h6>Temperature: {weather.temperature_2m}</h6>
                        <h6>Feels-like temperature: {weather.apparent_temperature}</h6>
                        <h6>Humidity: {weather.relative_humidity_2m}</h6>
                        <h6>Wind Speed: {weather.wind_speed_10m}</h6>
                        <button className="btn btn-secondary" onClick={()=>setWeather(null)} >Go Back</button>
                    </div>
                </div>
            )}
        </div>
    )
}
export default WeatherDetails