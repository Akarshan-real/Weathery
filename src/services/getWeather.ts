import { Weather } from "@/entity/Weather";
import WeatherApiResponse from "@/types/weather.type";
import testWeatherData from "@/data/testData/weather.json";
import axios from "axios";

const WEATHER_URL = "https://api.weatherapi.com/v1/current.json";

export const fetchWeather = async (city: string): Promise<Weather> => {
  if (process.env.DEV === "true" || process.env.NEXT_PUBLIC_DEV === "true") {
    return new Weather(testWeatherData as WeatherApiResponse);
  }

  try {
    const { data } = await axios.get<WeatherApiResponse>(WEATHER_URL, {
      params: {
        key: process.env.WEATHER_API_KEY,
        q: city,
        aqi: "yes",
        pollen: "no",
        lang: "en",
      },
    });

    return new Weather(data);
  } catch (err) {
    throw new Error(
      `Failed to fetch weather for "${city}": ${err instanceof Error ? err.message : "unknown error"}`
    );
  }
};
