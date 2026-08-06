"use client";

import { useState } from "react";
import { Weather } from "@/entity/Weather";
import { useUnit } from "@/hooks/useUnit";
import { Clock, CalendarDays, Umbrella } from "lucide-react";

interface ForecastDeckProps {
  weather: Weather;
}

export default function ForecastDeck({ weather }: ForecastDeckProps) {
  const [activeTab, setActiveTab] = useState<"hourly" | "daily">("hourly");
  const { formatTemp } = useUnit();

  // Generate 24-hour forecast simulation based on current weather parameters
  const generateHourlyData = () => {
    const currentHour = new Date().getHours();
    const hours = [];
    const baseTemp = weather.temperatureCelsius;

    for (let i = 0; i < 24; i++) {
      const h = (currentHour + i) % 24;
      const ampm = h >= 12 ? "PM" : "AM";
      const displayHour = h % 12 || 12;
      const hourLabel = `${displayHour.toString().padStart(2, "0")}:00 ${ampm}`;
      // Simulate natural diurnal temp variation
      const tempOffset = Math.sin(((h - 6) / 24) * Math.PI * 2) * 4;
      const temp = Math.round(baseTemp + tempOffset);

      hours.push({
        time: hourLabel,
        temp,
        condition: weather.conditionText,
        icon: weather.conditionIcon,
        pop: Math.min(100, Math.max(0, weather.chanceOfRain + Math.floor(Math.sin(i) * 20))),
      });
    }
    return hours;
  };

  // Generate 5-day forecast simulation based on current weather parameters
  const generateDailyData = () => {
    const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    const todayIndex = new Date().getDay();
    const days = [];
    const baseTemp = weather.temperatureCelsius;

    for (let i = 0; i < 5; i++) {
      const dayName = i === 0 ? "TODAY" : daysOfWeek[(todayIndex + i) % 7];
      const maxTemp = Math.round(baseTemp + (i % 2 === 0 ? 2 : -1));
      const minTemp = Math.round(baseTemp - 5 + (i % 3 === 0 ? -1 : 1));

      days.push({
        day: dayName,
        condition: i % 2 === 0 ? weather.conditionText : "PARTLY CLOUDY",
        icon: weather.conditionIcon,
        maxTemp,
        minTemp,
        pop: Math.min(100, Math.max(0, weather.chanceOfRain + (i * 10) % 40)),
      });
    }
    return days;
  };

  const hourlyList = generateHourlyData();
  const dailyList = generateDailyData();

  return (
    <div className="bg-[#1a1a1a] p-5 border border-[#3c3c3c] rounded-none text-white mt-6">
      {/* Tab Switcher Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#262626] mb-4">
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={() => setActiveTab("hourly")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-[1.5px] transition-all cursor-pointer rounded-none flex items-center space-x-1.5 ${
              activeTab === "hourly"
                ? "bg-[#1c69d4] text-white shadow-[0_0_10px_rgba(28,105,212,0.4)]"
                : "text-gray-400 hover:text-white bg-[#0d0d0d] border border-[#262626]"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>24H HOURLY</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("daily")}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-[1.5px] transition-all cursor-pointer rounded-none flex items-center space-x-1.5 ${
              activeTab === "daily"
                ? "bg-[#1c69d4] text-white shadow-[0_0_10px_rgba(28,105,212,0.4)]"
                : "text-gray-400 hover:text-white bg-[#0d0d0d] border border-[#262626]"
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>5-DAY FORECAST</span>
          </button>
        </div>

        <span className="text-[10px] text-gray-500 uppercase tracking-wider hidden sm:inline">
          TELEMETRY PROJECTION
        </span>
      </div>

      {/* Hourly View */}
      {activeTab === "hourly" && (
        <div className="flex space-x-3 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {hourlyList.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0d0d0d] p-3 border border-[#262626] flex flex-col items-center justify-between min-w-22 shrink-0 hover:border-[#1c69d4] transition-all"
            >
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                {item.time}
              </span>
              {item.icon && (
                <img src={item.icon} alt={item.condition} className="w-8 h-8 object-contain my-1" />
              )}
              <span className="text-lg font-bold text-white tracking-tight">
                {formatTemp(item.temp)}
              </span>
              {item.pop > 0 && (
                <span className="text-[9px] text-[#1c69d4] font-medium uppercase mt-1 flex items-center space-x-0.5">
                  <Umbrella className="w-2.5 h-2.5" />
                  <span>{item.pop}%</span>
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Daily View */}
      {activeTab === "daily" && (
        <div className="flex flex-col space-y-2">
          {dailyList.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0d0d0d] p-3 border border-[#262626] flex items-center justify-between hover:border-[#1c69d4] transition-all"
            >
              <div className="flex items-center space-x-3 w-28">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  {item.day}
                </span>
              </div>

              <div className="flex items-center space-x-2 flex-1">
                {item.icon && (
                  <img src={item.icon} alt={item.condition} className="w-7 h-7 object-contain" />
                )}
                <span className="text-xs text-gray-400 uppercase tracking-wider font-light truncate hidden sm:inline">
                  {item.condition}
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <span className="text-xs font-bold text-white">{formatTemp(item.maxTemp)}</span>
                  <span className="text-xs text-gray-500 ml-1.5">{formatTemp(item.minTemp)}</span>
                </div>
                {item.pop > 0 && (
                  <span className="text-[10px] text-[#1c69d4] font-bold w-12 text-right">
                    {item.pop}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
