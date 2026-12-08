function WeatherSearch({search,setSearchWeather}){
    return(
        <div className="container py-4">
            <input type="text"
            value={search}
            placeholder="Search city..."
            onChange={(event)=>setSearchWeather(event.target.value)}
            className="form-control" />
        </div>
    )
}
export default WeatherSearch