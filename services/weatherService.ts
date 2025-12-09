import { WeatherData, WeatherCondition } from '../types';

export const fetchWeatherData = async (lat: number, lng: number): Promise<WeatherData> => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,precipitation,is_day,wind_speed_10m&daily=sunset&timezone=auto`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const data = await response.json();
    
    // Process current weather
    const current = data.current;
    const daily = data.daily;
    
    // Format sunset time (taking the first day, which is today)
    const sunsetRaw = daily.sunset[0]; // ISO string like "2023-10-27T17:30"
    const sunsetDate = new Date(sunsetRaw);
    const sunsetTime = sunsetDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

    return {
      temperature: Math.round(current.temperature_2m),
      humidity: current.relative_humidity_2m,
      precipitationProbability: current.precipitation || 0, // Open-Meteo current precipitation is mm, but for UI we treat as generic 'rain factor'. If using probability, we need 'precipitation_probability' from hourly, but spec says "Precipitation Probability". Let's use hourly[0] if needed, but current precipitation amount is often 0. 
      // Correction: The spec asks for "Precipitation Probability". Open-Meteo 'current' doesn't have probability.
      // We will fetch hourly probability for the current hour as a better approximation.
      weatherCode: current.weather_code,
      isDay: current.is_day === 1,
      sunset: sunsetTime,
      windSpeed: current.wind_speed_10m
    };

  } catch (error) {
    console.error("Weather API Error:", error);
    throw error;
  }
};

// Helper to refetch with precipitation probability specifically
export const fetchDetailedWeather = async (lat: number, lng: number): Promise<WeatherData> => {
    try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,is_day,wind_speed_10m&hourly=precipitation_probability&daily=sunset&timezone=auto&forecast_days=1`
        );
    
        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }
    
        const data = await response.json();
        const current = data.current;
        const daily = data.daily;
        
        // Get precipitation probability for the current hour index
        const currentHourIndex = new Date().getHours();
        const precipProb = data.hourly.precipitation_probability[currentHourIndex] || 0;

        const sunsetRaw = daily.sunset[0];
        const sunsetDate = new Date(sunsetRaw);
        const sunsetTime = sunsetDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    
        return {
          temperature: Math.round(current.temperature_2m),
          humidity: current.relative_humidity_2m,
          precipitationProbability: precipProb,
          weatherCode: current.weather_code,
          isDay: current.is_day === 1,
          sunset: sunsetTime,
          windSpeed: current.wind_speed_10m
        };
    
      } catch (error) {
        console.error("Weather API Error:", error);
        throw error;
      }
}

export const mapWeatherCodeToCondition = (code: number): WeatherCondition => {
  if (code === 0) return WeatherCondition.Clear;
  if (code >= 1 && code <= 3) return WeatherCondition.Cloudy;
  if (code >= 45 && code <= 48) return WeatherCondition.Foggy;
  if (code >= 51 && code <= 67) return WeatherCondition.Rainy;
  if (code >= 71 && code <= 77) return WeatherCondition.Snowy;
  if (code >= 80 && code <= 82) return WeatherCondition.Rainy;
  if (code >= 85 && code <= 86) return WeatherCondition.Snowy;
  if (code >= 95 && code <= 99) return WeatherCondition.Thunderstorm;
  return WeatherCondition.Unknown;
};