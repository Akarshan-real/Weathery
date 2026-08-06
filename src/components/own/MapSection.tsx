"use client";

import dynamic from "next/dynamic";
import { useCityCache } from "@/hooks/useCityCache";
import { useWeatherCache } from "@/hooks/useWeatherCache";

// Import Leaflet Map dynamically with ssr disabled to prevent window object errors in Next.js SSR
const WeatherMap = dynamic(() => import("../map/WeatherMap"), {
  ssr: false,
});

export default function MapSection() {
  const { city, coords } = useCityCache();
  const { getCityWeather } = useWeatherCache();

  const weather = city ? getCityWeather(city) : null;

  // Prioritize pre-fetched autocomplete selection coordinates to fly immediately during API fetching
  const lat = coords?.lat ?? weather?.latitude;
  const lon = coords?.lon ?? weather?.longitude;

  return (
    <section className="w-full lg:w-7/12 flex flex-col h-[350px] sm:h-[450px] lg:h-auto">
      <div className="bg-[#1a1a1a] border border-[#3c3c3c] rounded-none flex-1 min-h-[350px] sm:min-h-[450px] lg:min-h-[500px] flex flex-col h-full">
        <div className="p-4 border-b border-[#3c3c3c] flex items-center justify-between bg-black shrink-0">
          <span className="text-xs font-bold uppercase tracking-[1.5px] text-white">
            TACTICAL RADAR MAP
          </span>
          <span className="text-xs text-[#7e7e7e] uppercase tracking-wider">
            LIVE TELEMETRY
          </span>
        </div>

        {/* Map Rendering Container */}
        <div className="flex-1 bg-[#0d0d0d] border-t border-[#262626] relative overflow-hidden h-full min-h-[300px] sm:min-h-[400px]">
          <WeatherMap
            lat={lat}
            lon={lon}
            cityName={weather?.locationName || city || undefined}
            temp={weather?.temperatureCelsius}
            condition={weather?.conditionText}
          />
        </div>
      </div>
    </section>
  );
}