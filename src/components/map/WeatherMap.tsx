"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cn } from "@/lib/utils";
import { Plus, Minus, Crosshair } from "lucide-react";

type MapThemeKey = "dark" | "voyager" | "positron";

const MAP_THEMES: Record<MapThemeKey, { name: string; url: string }> = {
  dark: {
    name: "DARK",
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  },
  voyager: {
    name: "VOYAGER",
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
  },
  positron: {
    name: "LIGHT",
    url: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
  },
};

// Helper component to smoothly animate the map when coordinates change
function MapController({ lat, lon, zoom }: { lat: number; lon: number; zoom: number }) {
  const map = useMap();
  
  useEffect(() => {
    // Physically lock and disable all cursor dragging and touch movement on the Leaflet map instance
    map.dragging.disable();
    map.touchZoom.disable();
    map.doubleClickZoom.disable();
    map.boxZoom.disable();
    map.keyboard.disable();

    // Force Leaflet to recalculate container dimensions on mobile mount & resize
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 100);

    if (lat !== undefined && lon !== undefined) {
      map.flyTo([lat, lon], zoom, {
        animate: true,
        duration: 2.0,
        easeLinearity: 0.25,
      });
    }

    return () => clearTimeout(timer);
  }, [lat, lon, zoom, map]);

  return null;
}

// Tactical Map Zoom & Re-Center Controls Component
function ZoomControls({ position, defaultZoom }: { position: [number, number]; defaultZoom: number }) {
  const map = useMap();

  return (
    <div className="absolute bottom-4 right-4 z-[1000] flex flex-col space-y-1.5">
      {/* Re-center Target Button */}
      <button
        type="button"
        title="Re-center Target"
        onClick={() => map.flyTo(position, defaultZoom, { animate: true, duration: 1.5 })}
        className="w-8 h-8 bg-black/90 text-gray-300 hover:text-white hover:bg-[#1c69d4] hover:border-[#1c69d4] border border-[#3c3c3c] flex items-center justify-center transition-all shadow-md cursor-pointer rounded-none"
      >
        <Crosshair className="w-4 h-4" />
      </button>

      {/* Zoom In Button */}
      <button
        type="button"
        title="Zoom In"
        onClick={() => map.zoomIn()}
        className="w-8 h-8 bg-black/90 text-gray-300 hover:text-white hover:bg-[#1c69d4] hover:border-[#1c69d4] border border-[#3c3c3c] flex items-center justify-center transition-all shadow-md cursor-pointer rounded-none"
      >
        <Plus className="w-4 h-4" />
      </button>

      {/* Zoom Out Button */}
      <button
        type="button"
        title="Zoom Out"
        onClick={() => map.zoomOut()}
        className="w-8 h-8 bg-black/90 text-gray-300 hover:text-white hover:bg-[#1c69d4] hover:border-[#1c69d4] border border-[#3c3c3c] flex items-center justify-center transition-all shadow-md cursor-pointer rounded-none"
      >
        <Minus className="w-4 h-4" />
      </button>
    </div>
  );
}

interface WeatherMapProps {
  lat?: number;
  lon?: number;
  cityName?: string;
  temp?: number;
  condition?: string;
}

export default function WeatherMap({ lat, lon, cityName, temp, condition }: WeatherMapProps) {
  const [currentTheme, setCurrentTheme] = useState<MapThemeKey>("dark");

  // World map initial view if no city is searched
  const isInitial = lat === undefined || lon === undefined;
  const centerLat = lat ?? 15;
  const centerLon = lon ?? 0;
  const position: [number, number] = [centerLat, centerLon];
  const zoom = isInitial ? 1.6 : 12;

  // Leaflet marker icon configuration to prevent blank icon error in Next.js
  const customIcon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41]
  });

  return (
    <div className="w-full h-full min-h-[350px] sm:min-h-[450px] lg:min-h-[500px] relative">
      {/* Tactical Map Theme Switcher Controls */}
      <div className="absolute top-3 right-3 z-[1000] flex space-x-1 bg-black/80 backdrop-blur-md p-1 border border-[#3c3c3c] rounded-none">
        {(Object.keys(MAP_THEMES) as MapThemeKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setCurrentTheme(key)}
            className={cn(
              "px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-none",
              currentTheme === key
                ? "bg-[#1c69d4] text-white shadow-[0_0_10px_rgba(28,105,212,0.5)]"
                : "text-gray-400 hover:text-white hover:bg-[#262626]"
            )}
          >
            {MAP_THEMES[key].name}
          </button>
        ))}
      </div>

      <MapContainer
        center={position}
        zoom={zoom}
        zoomControl={false}
        attributionControl={false}
        minZoom={1}
        maxBounds={[[-90, -180], [90, 180]]}
        maxBoundsViscosity={1.0}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        boxZoom={false}
        keyboard={false}
        touchZoom={false}
        style={{ width: "100%", height: "100%", minHeight: "350px", background: "#0d0d0d" }}
      >
        {/* Dynamic Base Tile Layer */}
        <TileLayer
          key={currentTheme}
          url={MAP_THEMES[currentTheme].url}
          noWrap={true}
        />

        {/* Dynamic Fly-To Controller */}
        <MapController lat={centerLat} lon={centerLon} zoom={zoom} />

        {/* Tactical Zoom In, Zoom Out, & Re-Center Controls */}
        <ZoomControls position={position} defaultZoom={zoom} />

        {/* City Marker */}
        {!isInitial && (
          <>
            {/* Outer radar scanning circle highlight */}
            <Circle
              center={position}
              radius={8000}
              pathOptions={{
                color: "#1c69d4",
                fillColor: "#1c69d4",
                fillOpacity: 0.1,
                weight: 1,
                dashArray: "6, 12",
              }}
            />
            {/* Inner telemetry target circle highlight */}
            <Circle
              center={position}
              radius={1000}
              pathOptions={{
                color: "#e22718",
                fillColor: "#e22718",
                fillOpacity: 0.4,
                weight: 1,
              }}
            />

            <Marker position={position} icon={customIcon}>
              <Popup className="custom-leaflet-popup">
                <div className="bg-[#1a1a1a] text-white p-2 border border-[#3c3c3c] font-sans">
                  <div className="text-[10px] font-bold text-[#1c69d4] uppercase tracking-wider">
                    TARGET TELEMETRY
                  </div>
                  <div className="text-sm font-bold uppercase mt-1">
                    {cityName ?? "Munich"}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {temp !== undefined ? `${Math.round(temp)}°C` : "N/A"} // {condition ?? "CLEAR"}
                  </div>
                </div>
              </Popup>
            </Marker>
          </>
        )}
      </MapContainer>
    </div>
  );
}
