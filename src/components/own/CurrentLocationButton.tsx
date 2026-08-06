"use client";

import { useState } from "react";
import { useCityCache } from "@/hooks/useCityCache";
import { Spinner } from "@/components/ui/spinner";

export default function CurrentLocationButton() {
  const { setCity } = useCityCache();
  const [isLoading, setIsLoading] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCity(`${latitude},${longitude}`);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error obtaining location:", error);
        setIsLoading(false);
      }
    );
  };

  return (
    <div className="flex items-center space-x-4 hover:scale-105 duration-300 ease-in-out">
      <button
        type="button"
        disabled={isLoading}
        onClick={handleGetLocation}
        className="h-10 px-4 text-xs font-bold uppercase tracking-[1.5px] border text-gray-400 hover:text-white border-[#3c3c3c] hover:border-white duration-400 transition-colors ease-in-out rounded-none bg-transparent cursor-pointer flex items-center space-x-2 disabled:opacity-50"
      >
        <span>USE CURRENT LOCATION</span>
        {isLoading && <Spinner className="size-3 text-[#1c69d4]" />}
      </button>
    </div>
  );
}