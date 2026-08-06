"use client";

import { Weather } from "@/entity/Weather";
import { Skeleton } from "@/components/ui/skeleton";
import { useFavorites } from "@/hooks/useFavorites";
import { useUnit } from "@/hooks/useUnit";
import TermTooltip from "@/components/own/TermTooltip";
import { Star, Wind, Droplets, Gauge, Sun, Clock, Compass, Eye, Cloud } from "lucide-react";

interface WeatherDetailsProps {
  className?: string;
  data?: Weather;
  activeCity?: string | null;
  isLoading?: boolean;
  onRefresh?: () => void;
}

export default function WeatherDetails({ className = "", data: w, activeCity, isLoading, onRefresh }: WeatherDetailsProps) {
  const { isPinned, togglePin } = useFavorites();
  const { formatTemp, unit } = useUnit();
  const pinned = w ? isPinned(w.locationName) : false;

  if (!activeCity) {
    return (
      <div className={`bg-[#1a1a1a] p-8 border border-[#3c3c3c] rounded-none text-left flex flex-col justify-center min-h-[300px] text-white ${className}`}>
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-1.5 h-6 bg-[#1c69d4]" />
          <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#1c69d4]">
            SYSTEM READY // WAITING FOR TELEMETRY
          </span>
        </div>

        <h1 className="text-3xl font-bold uppercase tracking-tight text-white mb-4">
          WEATHER TELEMETRY CONSOLE
        </h1>

        <p className="text-xs text-[#bbbbbb] uppercase tracking-wider mb-8 leading-relaxed font-light">
          Search for a location using the Mapbox search terminal, or click "Use Current Location" to query weather diagnostics. 
          The system will dynamically lock coordinates, perform flight transitions on the tactical radar map, and populate localized atmospheric telemetry.
        </p>

        <div className="border-t border-[#3c3c3c] pt-6 flex flex-col space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-1.5 h-1.5 bg-[#e22718]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              RADAR ZOOM CONTROLLER: Dynamic flyTo zoom transitions to targets
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-1.5 h-1.5 bg-[#e22718]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              AIR QUALITY INDEX: DEFRA standard particulate telemetry
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-1.5 h-1.5 bg-[#e22718]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              PERSISTENT CACHE: Stateful Redux store for offline rehydration
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading || (activeCity && !w)) {
    return (
      <div className={`bg-[#1a1a1a] p-6 border border-[#3c3c3c] rounded-none relative text-white ${className}`}>
        {/* Header Badge */}
        <div className="flex items-center justify-between mb-2">
          <Skeleton className="h-4 w-32 bg-[#262626] rounded-none" />
          <Skeleton className="h-3 w-28 bg-[#262626] rounded-none" />
        </div>

        {/* City Title & Coordinates Skeleton */}
        <Skeleton className="h-10 w-3/4 bg-[#262626] rounded-none mb-2 mt-1" />
        <Skeleton className="h-3 w-48 bg-[#262626] rounded-none mb-6" />

        {/* Main Temperature & Condition Summary Skeleton */}
        <div className="flex items-center space-x-5 mb-8 pb-6 border-b border-[#3c3c3c]">
          <Skeleton className="w-16 h-16 bg-[#262626] rounded-none" />
          <div className="flex flex-col space-y-2">
            <Skeleton className="h-16 w-36 bg-[#262626] rounded-none" />
            <Skeleton className="h-4 w-44 bg-[#262626] rounded-none" />
          </div>
        </div>

        {/* Primary Metrics Grid Skeletons */}
        <div className="flex flex-wrap gap-3">
          <Skeleton className="w-[calc(50%-6px)] h-20 bg-[#262626] rounded-none" />
          <Skeleton className="w-[calc(50%-6px)] h-20 bg-[#262626] rounded-none" />
          <Skeleton className="w-[calc(50%-6px)] h-20 bg-[#262626] rounded-none" />
          <Skeleton className="w-[calc(50%-6px)] h-20 bg-[#262626] rounded-none" />
        </div>
      </div>
    );
  }

  if (!w) {
    return (
      <div className={`bg-[#1a1a1a] p-8 border border-[#3c3c3c] rounded-none text-center flex flex-col items-center justify-center min-h-[300px] text-white ${className}`}>
        <div className="w-12 h-12 border border-[#e22718] text-[#e22718] flex items-center justify-center text-lg font-bold mb-4 bg-black">
          !
        </div>
        <h3 className="text-lg font-bold uppercase tracking-wider text-white mb-2">
          FAILED TO LOAD TELEMETRY
        </h3>
        <p className="text-xs text-[#7e7e7e] uppercase tracking-wider max-w-xs mb-6 font-light">
          No weather data available for "{activeCity}".
        </p>
        <button
          type="button"
          onClick={onRefresh}
          className="h-11 px-6 bg-white text-black text-xs font-bold uppercase tracking-[1.5px] hover:bg-[#e6e6e6] transition-colors rounded-none cursor-pointer"
        >
          REFRESH TELEMETRY
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-[#1a1a1a] p-6 border border-[#3c3c3c] rounded-none relative text-white ${className}`}>
      {/* Header Badge */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#1c69d4]">
          CURRENT CONDITIONS
        </span>
        <span className="text-[10px] uppercase tracking-wider text-[#7e7e7e] flex items-center space-x-1">
          <Clock className="w-3 h-3 text-[#1c69d4]" />
          <span>LOCAL TIME: {w.localTime}</span>
        </span>
      </div>

      {/* City Title & Pin Button */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-1">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-white break-words">
          {w.locationName}, {w.country}
        </h1>
        <button
          type="button"
          onClick={() => togglePin(w.locationName)}
          className={`flex items-center justify-center space-x-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer rounded-none shrink-0 self-start sm:self-auto ${
            pinned
              ? "bg-[#1c69d4] border-[#1c69d4] text-white shadow-[0_0_10px_rgba(28,105,212,0.4)]"
              : "bg-black/50 border-[#3c3c3c] text-gray-400 hover:text-white hover:border-white"
          }`}
        >
          <Star className={`w-3.5 h-3.5 ${pinned ? "fill-white" : ""}`} />
          <span>{pinned ? "PINNED" : "PIN CITY"}</span>
        </button>
      </div>

      <p className="text-xs text-[#7e7e7e] uppercase tracking-wider mb-6 flex flex-wrap items-center gap-1.5">
        <Compass className="w-3.5 h-3.5 text-[#1c69d4] shrink-0" />
        <span>LAT: {w.latitude}° N | LON: {w.longitude}° E</span>
      </p>

      {/* Main Temperature & Condition Summary */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-5 mb-8 pb-6 border-b border-[#3c3c3c]">
        {w.conditionIcon && (
          <img src={w.conditionIcon} alt={w.conditionText} className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0" />
        )}
        <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
          <span className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter">
            {formatTemp(w.temperatureCelsius, w.temperatureFahrenheit)}
          </span>
          <div className="text-sm text-[#bbbbbb] font-light">
            <div className="uppercase tracking-wider text-xs sm:text-sm">
              FEELS LIKE {formatTemp(w.feelsLikeCelsius)}
            </div>
            <div className="text-white font-bold uppercase tracking-wide text-sm sm:text-base mt-0.5">
              {w.conditionText}
            </div>
          </div>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Wind */}
        <div className="w-full bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="windDirection">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                WIND ({w.windDirection})
              </span>
            </TermTooltip>
            <Wind className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{w.windSpeedKph} KM/H</div>
          <div className="text-[10px] text-[#1c69d4] font-medium uppercase mt-0.5">
            {w.windCategory}
          </div>
        </div>

        {/* Humidity */}
        <div className="w-full bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="humidity">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                HUMIDITY
              </span>
            </TermTooltip>
            <Droplets className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{w.humidity}%</div>
          <div className="text-[10px] text-[#bbbbbb] mt-0.5 uppercase flex items-center space-x-1">
            <Cloud className="w-3 h-3 text-gray-500" />
            <TermTooltip termKey="cloudCoverage" showIcon={false}>
              <span>CLOUD {w.cloudCoverage}%</span>
            </TermTooltip>
          </div>
        </div>

        {/* Pressure */}
        <div className="w-full bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="pressure">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                PRESSURE
              </span>
            </TermTooltip>
            <Gauge className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{w.pressureMb} HPA</div>
          <div className="text-[10px] text-[#bbbbbb] mt-0.5 uppercase flex items-center space-x-1">
            <Eye className="w-3 h-3 text-gray-500" />
            <TermTooltip termKey="visibility" showIcon={false}>
              <span>VISIBILITY {w.visibilityKm} KM</span>
            </TermTooltip>
          </div>
        </div>

        {/* UV Index */}
        <div className="w-full bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="uvIndex">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                UV INDEX
              </span>
            </TermTooltip>
            <Sun className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{w.uvIndex} / 10</div>
          <div className="text-[10px] text-[#bbbbbb] mt-0.5 uppercase">
            RISK: {w.uvRisk}
          </div>
        </div>
      </div>
    </div>
  );
}
