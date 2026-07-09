// frontend/src/lib/weather.js

/**
 * Fetches real-time weather and soil data for a given city name using Open-Meteo (Free API)
 * @param {string} city - The name of the city or district
 * @returns {object|null} - Weather data object or null if failed
 */
export const getLocalWeather = async (city) => {
  try {
    // 1. Geocoding: Convert City Name to Latitude/Longitude
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoResponse.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("Location not found");
    }
    
    const { latitude, longitude, name, admin1, country } = geoData.results[0];

    // 2. Weather Fetch: Get Temp, Humidity, Rain, and Soil Moisture
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,soil_temperature_0cm&timezone=auto`
    );
    const weatherData = await weatherResponse.json();

    return {
      resolvedLocation: `${name}, ${admin1 || country}`,
      temperature: weatherData.current.temperature_2m,
      humidity: weatherData.current.relative_humidity_2m,
      precipitation: weatherData.current.precipitation,
      soilTemp: weatherData.current.soil_temperature_0cm,
    };
  } catch (error) {
    console.error("Failed to fetch weather data:", error);
    return null;
  }
};