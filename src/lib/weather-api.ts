import type { CurrentWeather, Forecast } from '@/types/weather';

// Use environment variables
const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5';

// Add validation to ensure API key is available
if (!API_KEY) {
  throw new Error('OpenWeather API key is not configured. Please add NEXT_PUBLIC_OPENWEATHER_API_KEY to your environment variables.');
}

async function fetcher(endpoint: string) {
  const response = await fetch(`${BASE_URL}/${endpoint}`);
  if (!response.ok) {
    const errorInfo = await response.json();
    throw new Error(errorInfo.message || 'Failed to fetch data');
  }
  return response.json();
}

export async function fetchWeatherAndForecast(city: string, units: 'metric' | 'imperial' = 'metric') {
  const [weather, forecast] = await Promise.all([
    fetcher(`weather?q=${city}&units=${units}&appid=${API_KEY}`) as Promise<CurrentWeather>,
    fetcher(`forecast?q=${city}&units=${units}&appid=${API_KEY}`) as Promise<Forecast>,
  ]);
  return { weather, forecast };
}