"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { History, Navigation, LocateFixed } from "lucide-react";
import generateSessionToken from "@/lib/uuid";
import { getSuggestions } from "@/services/getSuggestions";
import { getCoordinates } from "@/services/getCoordinates";
import { useCityCache } from "@/hooks/useCityCache";
import { useWeatherCache } from "@/hooks/useWeatherCache";
import { useUnit } from "@/hooks/useUnit";
import { LocationSuggestion } from "@/types/suggestion.type";

type Inputs = {
  city: string;
};

interface SearchBarProps {
  onSelectCity?: (cityName: string) => void;
  onSearchSubmit?: (cityName: string) => void;
}

export default function SearchForm({ onSelectCity, onSearchSubmit }: SearchBarProps) {
  const { city, setCity, deleteCity } = useCityCache();
  const { weatherMap } = useWeatherCache();
  const { formatTemp } = useUnit();

  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [sessionToken, setSessionToken] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isSelectingRef = useRef<boolean>(false);

  const handleLocateMe = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCity(`${latitude},${longitude}`);
        setIsLocating(false);
      },
      () => setIsLocating(false)
    );
  };

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Inputs>();

  const cityInput = watch("city");

  // Derive unique previous search history from Redux weather map (last 3 items)
  const previousSearches = useMemo(() => {
    const list: Array<{ name: string; temp?: number; condition?: string; lat?: number; lon?: number }> = [];
    const seen = new Set<string>();

    Object.entries(weatherMap).forEach(([key, w]) => {
      const displayKey = w.locationName || key;
      if (displayKey && !displayKey.includes(",") && !seen.has(displayKey.toLowerCase())) {
        seen.add(displayKey.toLowerCase());
        list.push({
          name: displayKey,
          temp: w.temperatureCelsius,
          condition: w.conditionText,
          lat: w.latitude,
          lon: w.longitude,
        });
      }
    });

    return list.slice(-3).reverse();
  }, [weatherMap]);

  // Initialize session token once on mount
  useEffect(() => {
    setSessionToken(generateSessionToken());
  }, []);

  // Synchronize input field value with active Redux city state
  useEffect(() => {
    setSuggestions([]);
    setIsOpen(false);
    if (city) {
      isSelectingRef.current = true;
      setValue("city", city);
    } else {
      setValue("city", "");
    }
  }, [city, setValue]);

  // Fetch suggestions with debouncing on input change
  useEffect(() => {
    if (isSelectingRef.current) {
      isSelectingRef.current = false;
      return;
    }

    if (!cityInput || cityInput.trim().length < 2) {
      setSuggestions([]);
      if (previousSearches.length > 0 && document.activeElement === dropdownRef.current?.querySelector("input")) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const token = sessionToken || generateSessionToken();
        const res = await getSuggestions(cityInput, token);

        setSuggestions(res.suggestions);
        setIsOpen(res.suggestions.length > 0);
      } catch (err) {
        console.error("Failed to fetch suggestions:", err);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [cityInput, sessionToken, previousSearches.length]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleFocus = () => {
    if (!cityInput || cityInput.trim().length < 2) {
      if (previousSearches.length > 0) {
        setIsOpen(true);
      }
    } else if (suggestions.length > 0) {
      setIsOpen(true);
    }
  };

  const handleSelect = async (suggestion: LocationSuggestion) => {
    const cityName = suggestion.name;
    isSelectingRef.current = true;
    setValue("city", cityName);
    setSuggestions([]);
    setIsOpen(false);
    
    if (onSelectCity) {
      onSelectCity(cityName);
    }

    // Renew session token after selection
    const currentToken = sessionToken || generateSessionToken();
    setSessionToken(generateSessionToken());

    try {
      // Pre-fetch suggestion coordinates and store them locally
      const [longitude, latitude] = await getCoordinates(currentToken, suggestion.mapbox_id);
      setSelectedCoords({ lat: latitude, lon: longitude });
    } catch (err) {
      console.error("Failed to fetch suggestion coordinates:", err);
    }
  };

  const handleSelectHistory = (item: { name: string; lat?: number; lon?: number }) => {
    isSelectingRef.current = true;
    setValue("city", item.name);
    setSuggestions([]);
    setIsOpen(false);
    
    const coords = item.lat !== undefined && item.lon !== undefined ? { lat: item.lat, lon: item.lon } : null;
    setCity(item.name, coords);

    if (onSelectCity) {
      onSelectCity(item.name);
    }
    if (onSearchSubmit) {
      onSearchSubmit(item.name);
    }
  };

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    setIsOpen(false);
    setCity(data.city, selectedCoords);
    setSelectedCoords(null);

    if (onSearchSubmit) {
      onSearchSubmit(data.city);
    }
  };

  const handleClear = () => {
    setValue("city", "");
    setSuggestions([]);
    setIsOpen(false);
    setSelectedCoords(null);
    deleteCity();
  };

  const showHistory = (!cityInput || cityInput.trim().length < 2) && previousSearches.length > 0;
  const showLiveSuggestions = cityInput && cityInput.trim().length >= 2 && suggestions.length > 0;

  return (
    <div ref={dropdownRef} className="relative w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-[#1a1a1a] p-5 border border-[#3c3c3c] rounded-none">
        {/* Upper Label */}
        <div className="flex items-center justify-between mb-2">
          <label className="block text-[11px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
            SEARCH LOCATION
          </label>
          <span className="text-[10px] uppercase tracking-wider text-[#1c69d4] font-medium">
            MAPBOX TELEMETRY
          </span>
        </div>

        {/* Input & Action Button Container */}
        <div className="relative flex space-x-2">
          <div className="relative flex-1">
            <input
              {...register("city", { required: true })}
              type="text"
              autoComplete="off"
              placeholder="ENTER CITY (E.G. MUNICH, TOKYO, NEW YORK)"
              onFocus={handleFocus}
              className="w-full h-12 bg-black border border-[#3c3c3c] px-4 text-sm tracking-wide text-white placeholder-[#7e7e7e] focus:outline-none focus:border-[#1c69d4] focus:bg-[#050505] focus:shadow-[0_0_20px_rgba(28,105,212,0.25)] hover:border-gray-500 transition-all duration-300 rounded-none pr-10 uppercase"
            />

            {/* Loading / GPS Action inside Input */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
              {isLoading || isLocating ? (
                <div className="w-4 h-4 border-2 border-[#1c69d4] border-t-transparent animate-spin rounded-full" />
              ) : (
                <button
                  type="button"
                  onClick={handleLocateMe}
                  title="Use My Location"
                  className="text-gray-500 hover:text-[#1c69d4] transition-colors cursor-pointer"
                >
                  <LocateFixed className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Submit Search Button */}
          <button
            type="submit"
            className="h-12 px-6 bg-white text-black text-xs font-bold uppercase tracking-[1.5px] hover:bg-[#1c69d4] hover:text-white hover:shadow-[0_0_20px_rgba(28,105,212,0.5)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 rounded-none shrink-0 cursor-pointer"
          >
            SEARCH
          </button>

          {/* Dedicated Clear Button */}
          {cityInput && (
            <button
              type="button"
              onClick={handleClear}
              className="h-12 px-6 border border-[#3c3c3c] text-gray-400 hover:text-[#e22718] hover:border-[#e22718] hover:shadow-[0_0_15px_rgba(226,39,24,0.3)] hover:scale-[1.03] active:scale-[0.97] text-xs font-bold uppercase tracking-[1.5px] transition-all duration-300 rounded-none shrink-0 cursor-pointer bg-transparent"
            >
              CLEAR
            </button>
          )}
        </div>

        {errors.city && (
          <p className="text-[#e22718] text-xs mt-2 uppercase tracking-wider font-semibold">
            PLEASE ENTER A LOCATION NAME
          </p>
        )}
      </form>

      {/* Autocomplete & Redux Search History Dropdown List */}
      {isOpen && (showLiveSuggestions || showHistory) && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-[#1a1a1a] border border-[#3c3c3c] shadow-2xl z-50 rounded-none overflow-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden divide-y divide-[#262626]">
          {/* Live Autocomplete Suggestions */}
          {showLiveSuggestions &&
            suggestions.map((suggestion, index) => (
              <button
                key={`${suggestion.mapbox_id}-${index}`}
                type="button"
                onClick={() => handleSelect(suggestion)}
                className="w-full text-left p-3.5 hover:bg-[#262626] hover:pl-5 cursor-pointer transition-all duration-200 ease-in-out group flex items-center justify-between space-x-3"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-2 h-2 bg-[#1c69d4] shrink-0 group-hover:bg-[#e22718] group-hover:scale-125 transition-all duration-200" />

                  <span className="text-sm font-bold text-white uppercase tracking-wide truncate group-hover:text-white transition-colors duration-200">
                    {[
                      suggestion.name,
                      suggestion.context?.district?.name,
                      suggestion.context?.region?.name,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </div>

                <span className="text-[10px] text-[#7e7e7e] uppercase tracking-wider group-hover:text-white group-hover:translate-x-1 transition-all duration-200 shrink-0">
                  SELECT →
                </span>
              </button>
            ))}

          {/* Search History */}
          {showHistory && (
            <>
              <div className="px-3.5 py-2 bg-[#121212] flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#1c69d4]">
                  RECENT SEARCH HISTORY
                </span>
              </div>
              {previousSearches.map((item, index) => (
                <button
                  key={`history-${item.name}-${index}`}
                  type="button"
                  onClick={() => handleSelectHistory(item)}
                  className="w-full text-left p-3.5 hover:bg-[#262626] hover:pl-5 cursor-pointer transition-all duration-200 ease-in-out group flex items-center justify-between space-x-3"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="w-2 h-2 bg-[#1c69d4] shrink-0 group-hover:bg-[#e22718] group-hover:scale-125 transition-all duration-200" />

                    <div>
                      <div className="text-sm font-bold text-white uppercase tracking-wide truncate group-hover:text-white transition-colors duration-200">
                        {item.name}
                      </div>
                      {item.temp !== undefined && (
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider font-light mt-0.5">
                          {formatTemp(item.temp)} {item.condition ? `• ${item.condition}` : ""}
                        </div>
                      )}
                    </div>
                  </div>

                  <History className="w-4 h-4 text-[#7e7e7e] group-hover:text-white group-hover:rotate-12 transition-all duration-200 shrink-0" />
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
