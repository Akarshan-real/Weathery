"use client";

import { Weather } from "@/entity/Weather";
import ForecastDeck from "./ForecastDeck";
import { Skeleton } from "@/components/ui/skeleton";
import TermTooltip from "./TermTooltip";
import { CloudRain, Wind, Thermometer, Activity, CloudFog, Cpu } from "lucide-react";

interface ExtendedTelemetryProps {
  weather?: Weather | null;
  isLoading?: boolean;
}

export default function ExtendedTelemetrySection({ weather: w, isLoading }: ExtendedTelemetryProps) {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1a1a1a] p-6 border border-[#3c3c3c] rounded-none mt-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-4 w-48 bg-[#262626] rounded-none" />
          <Skeleton className="h-3 w-32 bg-[#262626] rounded-none" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <Skeleton className="h-20 bg-[#262626] rounded-none" />
          <Skeleton className="h-20 bg-[#262626] rounded-none" />
          <Skeleton className="h-20 bg-[#262626] rounded-none" />
          <Skeleton className="h-20 bg-[#262626] rounded-none" />
        </div>
        <Skeleton className="h-36 bg-[#262626] rounded-none" />
      </div>
    );
  }

  if (!w) return null;

  return (
    <div className="w-full bg-[#1a1a1a] p-6 border border-[#3c3c3c] rounded-none mt-6 text-white space-y-6">
      {/* Section Title */}
      <div className="flex items-center justify-between pb-3 border-b border-[#3c3c3c]">
        <div className="flex items-center space-x-3">
          <div className="w-1.5 h-5 bg-[#1c69d4]" />
          <span className="text-xs font-bold uppercase tracking-[1.5px] text-white flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-[#1c69d4]" />
            <span>EXTENDED TELEMETRY DIAGNOSTICS // {w.locationName}</span>
          </span>
        </div>
        <span className="text-[10px] text-[#7e7e7e] uppercase tracking-wider">
          ATMOSPHERIC PROJECTIONS
        </span>
      </div>

      {/* Secondary Metrics Bar (4 Grid Columns across Full Width) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="precipitation">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                PRECIPITATION
              </span>
            </TermTooltip>
            <CloudRain className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{w.precipitationMm} MM</div>
          <div className="text-[10px] text-[#1c69d4] font-medium uppercase mt-0.5">
            RAIN CHANCE {w.chanceOfRain}%
          </div>
        </div>

        <div className="bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="windGust">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                WIND GUSTS
              </span>
            </TermTooltip>
            <Wind className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{w.gustKph} KM/H</div>
          <div className="text-[10px] text-[#bbbbbb] mt-0.5 uppercase">
            DIR {w.windDirection}
          </div>
        </div>

        <div className="bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="dewPoint">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                DEW POINT
              </span>
            </TermTooltip>
            <Thermometer className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white">{Math.round(w.dewPointCelsius)}°C</div>
          <div className="text-[10px] text-[#bbbbbb] mt-0.5 uppercase">
            ATMOSPHERIC DEW
          </div>
        </div>

        <div className="bg-[#0d0d0d] p-4 border border-[#262626]">
          <div className="flex items-center justify-between">
            <TermTooltip termKey="airQuality">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e]">
                AIR QUALITY
              </span>
            </TermTooltip>
            <Activity className="w-4 h-4 text-[#1c69d4]" />
          </div>
          <div className="text-xl font-bold mt-1 text-white uppercase">
            {w.airQualityLevel}
          </div>
          <div className="text-[10px] text-[#bbbbbb] mt-0.5 uppercase">
            DEFRA INDEX {w.gbDefraIndex}/10
          </div>
        </div>
      </div>

      {/* Detailed Air Quality Breakdown Meter */}
      <div className="bg-[#0d0d0d] p-5 border border-[#262626]">
        <div className="flex items-center justify-between mb-4">
          <TermTooltip termKey="airQuality">
            <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7e7e7e] flex items-center space-x-1.5">
              <CloudFog className="w-3.5 h-3.5 text-[#1c69d4]" />
              <span>AIR QUALITY PARTICULATE BREAKDOWN (DEFRA: {w.gbDefraIndex}/10)</span>
            </span>
          </TermTooltip>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#1c69d4]">
            LEVEL: {w.airQualityLevel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase mb-1.5">
              <TermTooltip termKey="pm2_5">
                <span>PM2.5 FINE PARTICULATES</span>
              </TermTooltip>
              <span>{Math.round(w.pm2_5)} µg/m³</span>
            </div>
            <div className="h-2 w-full bg-[#1a1a1a] border border-[#262626] overflow-hidden">
              <div
                className="h-full bg-[#1c69d4] transition-all duration-500"
                style={{ width: `${Math.min(100, (w.pm2_5 / 35) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase mb-1.5">
              <TermTooltip termKey="pm10">
                <span>PM10 COARSE PARTICULATES</span>
              </TermTooltip>
              <span>{Math.round(w.pm10)} µg/m³</span>
            </div>
            <div className="h-2 w-full bg-[#1a1a1a] border border-[#262626] overflow-hidden">
              <div
                className="h-full bg-[#1c69d4] transition-all duration-500"
                style={{ width: `${Math.min(100, (w.pm10 / 50) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 24-Hour Hourly & 5-Day Forecast Deck */}
      <ForecastDeck weather={w} />
    </div>
  );
}
