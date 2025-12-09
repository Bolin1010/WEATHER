import { GoogleGenAI } from "@google/genai";
import { WeatherData, City, WeatherCondition } from '../types';
import { mapWeatherCodeToCondition } from './weatherService';

export const getOutfitSuggestion = async (city: City, weather: WeatherData): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("API Key is missing");
        return "Please configure your API Key to get suggestions.";
    }

    const ai = new GoogleGenAI({ apiKey });
    const condition = mapWeatherCodeToCondition(weather.weatherCode);

    const prompt = `
      You are a professional fashion stylist. Provide a short, trendy, and practical outfit recommendation for someone in ${city.name} today.
      
      Current Weather Data:
      - Condition: ${condition}
      - Temperature: ${weather.temperature}°C
      - Humidity: ${weather.humidity}%
      - Precipitation Chance: ${weather.precipitationProbability}%
      - Wind Speed: ${weather.windSpeed} km/h
      
      Style: Casual chic, modern.
      Constraint: Keep it under 50 words. Focus on layers and material suitable for the weather.
      Format: Plain text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate a suggestion at this time.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't reach the stylist right now. Please try again later.";
  }
};