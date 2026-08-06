"use client";

import Header from "@/components/own/Header";
import MapSection from "@/components/own/MapSection";
import SearchForm from "@/components/own/SearchForm";
import WeatherDetails from "@/components/own/WeatherDetails";
import { Weather } from "@/entity/Weather";
import { useWeatherCache } from "@/hooks/useWeatherCache";
import { useCityCache } from "@/hooks/useCityCache";
import axiosInstance from "@/lib/axios";
import { useEffect, useState } from "react";

import PinnedCitiesBar from "@/components/own/PinnedCitiesBar";
import ExtendedTelemetrySection from "@/components/own/ExtendedTelemetrySection";
import Footer from "@/components/own/Footer";
import { Component as NeonLoader } from "@/components/ui/neon-loader";

export default function Home() {
  const { city, setCity } = useCityCache();
  const { getCityWeather, setCityWeather } = useWeatherCache();

  const [refreshKey, setRefreshKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isBooting, setIsBooting] = useState(true);

  // 1-second initial boot sequence timer
  useEffect(() => {
    const bootTimer = setTimeout(() => {
      setIsBooting(false);
    }, 1000);
    return () => clearTimeout(bootTimer);
  }, []);

  // Derive weather directly from Redux cache map
  const weather = city ? getCityWeather(city) : null;

  useEffect(() => {
    if (!city) return;

    setIsLoading(true);
    const cachedData = getCityWeather(city) as Weather & { _fetchedAt?: number };
    const isCacheValid = cachedData && cachedData._fetchedAt && (Date.now() - cachedData._fetchedAt) < 60 * 60 * 1000;

    if (cachedData) {
      if (city.includes(",") && cachedData.locationName) {
        setCity(cachedData.locationName, { lat: cachedData.latitude, lon: cachedData.longitude });
      }
      if (isCacheValid && refreshKey === 0) {
        // Show brief satellite telemetry scanning animation even when data is cached
        const timer = setTimeout(() => {
          setIsLoading(false);
        }, 450);
        return () => clearTimeout(timer);
      }
    }

    (async () => {
      try {
        const { data: resData } = await axiosInstance.get<{ success: boolean; data: Weather }>(
          `api/weather/${city}`
        );

        const weatherData = resData?.data ?? (resData as unknown as Weather);
        if (weatherData) {
          setCityWeather(city, weatherData);
          if (weatherData.locationName) {
            setCityWeather(weatherData.locationName, weatherData);
            setCity(weatherData.locationName, { lat: weatherData.latitude, lon: weatherData.longitude });
          }
        }
      } catch (err) {
        console.error("Error fetching weather:", err);
      } finally {
        setTimeout(() => {
          setIsLoading(false);
        }, 300);
      }
    })();
  }, [city, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      {/* Initial Boot Sequence Neon Loader Overlay */}
      <div
        className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-all duration-700 ease-out ${
          isBooting
            ? "opacity-100 scale-100"
            : "opacity-0 pointer-events-none scale-105"
        }`}
      >
        <NeonLoader />
      </div>

      {/* Main Dashboard Surface with Fade-In Entrance */}
      <main
        className={`min-h-screen bg-black text-white font-sans antialiased selection:bg-[#1c69d4] selection:text-white transition-all duration-700 ease-out ${
          isBooting
            ? "opacity-0 scale-[0.99]"
            : "opacity-100 scale-100"
        }`}
      >
        <Header />

        <div className="max-w-360 mx-auto px-6 py-8 flex flex-col space-y-6">
          {/* Top Row: Balanced Left Primary Telemetry Box + Right Map Section */}
          <div className="flex flex-col lg:flex-row gap-6">
            <section className="w-full lg:w-5/12 flex flex-col space-y-6">
              <SearchForm />
              <PinnedCitiesBar />

              <WeatherDetails data={weather ?? undefined} activeCity={city} isLoading={isLoading} onRefresh={handleRefresh} />
            </section>

            <MapSection />
          </div>

          {/* Bottom Row: Full-Width Extended Telemetry Section (Air Quality & Forecast Deck) */}
          <ExtendedTelemetrySection weather={weather ?? undefined} isLoading={isLoading} />
        </div>

        <Footer />
      </main>
    </>
  );
}