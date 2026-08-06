"use client";

import { useUnit } from "@/hooks/useUnit";

export default function UnitToggle() {
  const { unit, toggleUnit, setUnit } = useUnit();

  return (
    <div className="flex items-center bg-[#0d0d0d] border border-[#3c3c3c] p-0.5 rounded-none">
      <button
        type="button"
        onClick={() => setUnit("C")}
        className={`px-3 py-1 text-xs font-bold transition-all cursor-pointer rounded-none ${
          unit === "C"
            ? "bg-[#1c69d4] text-white shadow-[0_0_10px_rgba(28,105,212,0.4)]"
            : "text-gray-400 hover:text-white"
        }`}
      >
        °C
      </button>
      <button
        type="button"
        onClick={() => setUnit("F")}
        className={`px-3 py-1 text-xs font-bold transition-all cursor-pointer rounded-none ${
          unit === "F"
            ? "bg-[#1c69d4] text-white shadow-[0_0_10px_rgba(28,105,212,0.4)]"
            : "text-gray-400 hover:text-white"
        }`}
      >
        °F
      </button>
    </div>
  );
}
