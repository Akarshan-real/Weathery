"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { useCityCache } from "@/hooks/useCityCache";
import { useWeatherCache } from "@/hooks/useWeatherCache";
import { useUnit } from "@/hooks/useUnit";
import { Star, X } from "lucide-react";

export default function PinnedCitiesBar() {
  const { pinnedCities, togglePin } = useFavorites();
  const { city: activeCity, setCity } = useCityCache();
  const { getCityWeather } = useWeatherCache();
  const { formatTemp } = useUnit();

  if (!pinnedCities || pinnedCities.length === 0) return null;

  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex items-center space-x-1.5 shrink-0 pr-2 border-r border-[#3c3c3c]">
        <Star className="w-3 h-3 text-[#1c69d4] fill-[#1c69d4]" />
        <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
          PINNED
        </span>
      </div>

      <div className="flex items-center space-x-2 shrink-0">
        {pinnedCities.map((cityName) => {
          const weather = getCityWeather(cityName);
          const isActive = activeCity?.toLowerCase() === cityName.toLowerCase();

          return (
            <div
              key={cityName}
              className={`flex items-center space-x-2 px-3 py-1.5 border transition-all duration-200 cursor-pointer rounded-none group ${
                isActive
                  ? "bg-[#1c69d4] border-[#1c69d4] text-white shadow-[0_0_12px_rgba(28,105,212,0.4)]"
                  : "bg-[#1a1a1a] border-[#3c3c3c] text-gray-300 hover:border-white hover:text-white"
              }`}
              onClick={() => setCity(cityName)}
            >
              <span className="text-xs font-bold uppercase tracking-wider">
                {cityName}
              </span>
              {weather?.temperatureCelsius !== undefined && (
                <span className="text-[10px] font-medium text-gray-300">
                  {formatTemp(weather.temperatureCelsius, weather.temperatureFahrenheit)}
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePin(cityName);
                }}
                className="text-gray-400 hover:text-[#e22718] transition-colors p-0.5"
                title="Unpin location"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
