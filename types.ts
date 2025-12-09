export interface City {
  name: string;
  lat: number;
  lng: number;
  country: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  precipitationProbability: number;
  weatherCode: number;
  isDay: boolean;
  sunset: string; // Time string
  windSpeed: number;
}

export enum WeatherCondition {
  Clear = 'Clear',
  Cloudy = 'Cloudy',
  Rainy = 'Rainy',
  Snowy = 'Snowy',
  Thunderstorm = 'Thunderstorm',
  Foggy = 'Foggy',
  Unknown = 'Unknown'
}