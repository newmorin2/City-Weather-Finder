import { useState } from 'react'

import './App.css'
import WeatherList from './components/WeatherList'

function App() {
  return(
    <div className='container py-4'>
      <WeatherList />
    </div>
  )
}

export default App
