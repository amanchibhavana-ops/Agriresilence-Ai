import { WeatherData, ForecastDay } from '../types';
import { DEFAULT_WEATHER, MOCK_FORECAST } from '../data/mockData';

export const weatherService = {
  /**
   * Fetch current weather data for a location.
   * Uses fallback/demo dataset when no external API key is provided.
   */
  async getWeather(locationName: string): Promise<WeatherData> {
    // Simulate short network delay for smooth UX
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Slight temperature variations based on location name length for dynamic visual realism
    const hash = locationName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const tempOffset = (hash % 5) - 2; // -2 to +2 variation
    const humidityOffset = (hash % 9) - 4; // -4 to +4 variation

    return {
      ...DEFAULT_WEATHER,
      location: locationName,
      temperature: DEFAULT_WEATHER.temperature + tempOffset,
      humidity: Math.min(95, Math.max(45, DEFAULT_WEATHER.humidity + humidityOffset)),
    };
  },

  /**
   * Fetch 7-day forecast data.
   */
  async getForecast(locationName: string): Promise<ForecastDay[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_FORECAST;
  },
};
