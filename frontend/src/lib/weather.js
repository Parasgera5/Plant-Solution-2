// frontend/src/lib/weather.js

/**
 * Fetches real-time weather and soil data for a given city name using Open-Meteo (Free API)
 * @param {string} city - The name of the city or district
 * @returns {object|null} - Weather data object or null if failed
 */
// frontend/src/lib/weather.js
export const getLocalWeather = async (city) => {
  try {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoResponse.json();
    
    if (!geoData.results) return null; // Return null instead of crashing

    const { latitude, longitude, name, admin1 } = geoData.results[0];
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation&timezone=auto`
    );
    const weatherData = await weatherResponse.json();

    // Check if current data exists before accessing it
    if (!weatherData.current) return null;

    return {
      resolvedLocation: `${name}, ${admin1}`,
      temperature: weatherData.current.temperature_2m,
      humidity: weatherData.current.relative_humidity_2m,
      precipitation: weatherData.current.precipitation,
    };
  } catch (error) {
    return null; // Return null on failure so UI handles it gracefully
  }
};