# Country Weather Dashboard

A React application that allows users to search for cities and view their current weather conditions using the Open-Meteo API.

## Features

- Search for cities by name.
- Display matching cities and their countries.
- View city coordinates (latitude and longitude).
- Fetch current weather information for a selected city.
- Display temperature, feels-like temperature, humidity, and wind speed.
- Loading and error handling.

## Technologies Used

- React JS
- JavaScript
- Bootstrap 
- HTML5
- Open-Meteo API

## APIs Used

This project uses two free APIs from Open-Meteo. No API key is required.

**1. Geocoding API**

Used to search for cities and retrieve their coordinates.

`https://geocoding-api.open-meteo.com/v1/search`

**2. Weather Forecast API**

Used to retrieve current weather conditions using the selected city's coordinates.

`https://api.open-meteo.com/v1/forecast`


## React Concepts Practised

- `useState` for managing application state.
- `useEffect` for handling API requests.
- `fetch()` for retrieving API data.
- `async/await` for asynchronous operations.
- `try/catch/finally` for error and loading handling.
- Props for passing data between components.
- `.map()` for displaying city results.
- Conditional rendering for displaying loading, errors, and weather information.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate into the project folder:

   ```bash
   cd weather-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## Acknowledgements

Weather and geocoding data provided by [Open-Meteo](https://open-meteo.com/).