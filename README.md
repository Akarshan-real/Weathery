<div align="center">

# WEATHERY

**Real-Time Meteorological Telemetry & Tactical Radar Mapping Service**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-1c69d4?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-1c69d4?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0d0d0d?style=flat-square&logo=tailwindcss&logoColor=00a6ff)](https://tailwindcss.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-1a1a1a?style=flat-square&logo=leaflet&logoColor=199900)](https://leafletjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-e22718?style=flat-square)](./LICENSE)

[Overview](#overview) · [Capabilities](#capabilities) · [Architecture](#system-architecture) · [API Reference](#service-api-reference) · [Telemetry Model](#telemetry-domain-model) · [Tech Stack](#technology-stack)

</div>

---

## Overview

**Weathery** is a web-based meteorological telemetry and spatial radar mapping service built on the Next.js App Router. Engineered with a motorsport-inspired dark cockpit aesthetic (`#000000` canvas, `#1a1a1a` modular telemetry surfaces, `#1c69d4` electric blue accents, and `#e22718` target indicators), it pairs live atmospheric diagnostics and UK DEFRA air-quality breakdowns with an interactive, smooth-flying Leaflet radar map and Mapbox Search Box geocoding.

---

## Capabilities

### Tactical Radar Map
- **Dynamic Target Fly-To**: Automatically animates (`2.0s` `flyTo`) to resolved coordinates with an `8,000 m` dashed radar scan perimeter (`#1c69d4`), a `1,000 m` target lock ring (`#e22718`), and an interactive marker popup displaying city name, temperature, and sky condition.
- **Locked Viewport & Precision Controls**: Disables accidental drag/scroll drift while providing dedicated **Zoom In**, **Zoom Out**, and **Re-center Target** controls.
- **Multi-Theme Basemaps**: Instant switching across three CartoDB tile layers: **DARK** (`dark_all`), **VOYAGER** (`rastertiles/voyager`), and **LIGHT** (`light_all`).

### Location Search & Geolocation
- **Mapbox Search Box Autocomplete**: Debounced (`300 ms`) place-type suggestions paired with UUID session tokens and eager coordinate pre-fetching via `/api/coordinates/[...cityId]` so map transitions begin immediately upon selection.
- **Browser Geolocation**: One-click **Use Current Location** triggers in both the header and search bar resolve `latitude,longitude` directly from `navigator.geolocation`.
- **Recent Search History**: Automatically stores up to the 3 most recent city lookups (excluding raw coordinate queries) with cached temperature and condition summaries.

### Atmospheric & Air-Quality Diagnostics
- **Primary Telemetry Panel**: Displays local time (12-hour AM/PM), GPS coordinates (`LAT` / `LON`), condition icon, actual & feels-like temperatures, wind speed/direction/category, relative humidity, cloud coverage, barometric pressure (`hPa`), visibility (`km`), and UV index with risk classification.
- **Extended Diagnostics**: Tracks precipitation (`mm`), rain probability (`%`), wind gusts (`km/h`), dew point (`°C`), and a particulate air-quality breakdown (**PM2.5** and **PM10** in `µg/m³` plus **GB DEFRA Index** `1–10`).
- **24H Hourly & 5-Day Forecast Deck**: Tabbed projection deck generating diurnal 24-hour and 5-day high/low temperature and precipitation outlooks from current telemetry parameters.
- **Interactive Telemetry Glossary**: Hover tooltips (`TermTooltip`) explain 13 meteorological and air-quality metrics inline using `TELEMETRY_GLOSSARY`.

### Stateful Persistence & UX
- **Pinned Cities Bar**: Star any active city to pin it to a quick-switch bar showing live cached temperatures.
- **Global Unit Toggle**: Instant switching between **°C** and **°F** synchronized across primary metrics, pinned badges, search history, and forecast cards.
- **60-Minute Client Cache**: `redux-persist` (`localStorage` key `weatherApp`) persists `weather`, `city`, `favorites`, and `unit` state across sessions and serves cached telemetry within a 1-hour freshness window.
- **Boot & Fault Handling**: Features a 1-second neon boot sequence (`NeonLoader`), Lenis smooth scrolling, Vercel Analytics, a dedicated fault boundary (`error.tsx`), and an unmapped-route screen (`not-found.tsx`).

---

## System Architecture

```mermaid
flowchart LR
    subgraph Client["Client Dashboard (Next.js App Router)"]
        UI["Telemetry UI\n(SearchForm, WeatherDetails,\nExtendedTelemetry, ForecastDeck)"]
        Map["Tactical Radar Map\n(React-Leaflet / CartoDB Tiles)"]
        Store["Redux Toolkit + Persist\n(weather, city, favorites, unit)"]
        UI <--> Store
        Store --> Map
    end

    subgraph Server["Next.js Route Handlers"]
        WeatherAPI_Route["GET /api/weather/[...city]"]
        Coords_Route["GET /api/coordinates/[...cityId]"]
        Ping_Route["GET /api/ping"]
        Entity["Weather Entity\n(Normalization & Derived Metrics)"]
        WeatherAPI_Route --> Entity
    end

    subgraph Upstream["External Services"]
        MapboxSuggest["Mapbox Search Box\n/suggest"]
        MapboxRetrieve["Mapbox Search Box\n/retrieve"]
        WeatherAPI["WeatherAPI\n/v1/current.json (aqi=yes)"]
        Carto["CartoDB Basemaps\n(dark / voyager / light)"]
    end

    UI -->|Debounced Query| MapboxSuggest
    UI -->|Pre-fetch Coords| Coords_Route
    Coords_Route --> MapboxRetrieve
    UI -->|Fetch Telemetry| WeatherAPI_Route
    WeatherAPI_Route --> WeatherAPI
    Map -->|Tile Requests| Carto
```

---

## Service API Reference

All API routes return a Zod-validated JSON envelope (`src/helpers/response.ts`) with unified Axios and runtime error normalization (`src/helpers/errorResponse.ts`):

```json
{
  "success": true,
  "message": "optional status message",
  "data": {}
}
```

### `GET /api/ping`
Service health check endpoint.
- **Response (`200`)**: `{ "success": true, "message": "pong" }`

### `GET /api/weather/[...city]`
Fetches current meteorological conditions and air quality data for a city name or `lat,lon` coordinate pair, normalized into a `Weather` entity.
- **Path Parameters**: `city` — City name (e.g., `munich`, `new york`) or coordinates (e.g., `22.87,88.01`). Multi-segment paths are joined and URL-decoded.
- **Behavior**: Queries `https://api.weatherapi.com/v1/current.json` with `aqi=yes`, or serves fixture data from `src/data/testData/weather.json` when `DEV=true` or `NEXT_PUBLIC_DEV=true`.
- **Response (`200`)**: `{ "success": true, "data": Weather }`
- **Error (`400`)**: Missing city parameter.

### `GET /api/coordinates/[...cityId]`
Resolves a Mapbox Search Box `mapbox_id` into geographic coordinates using a generated session token.
- **Path Parameters**: `cityId` — Mapbox feature identifier from `/suggest`.
- **Response (`200`)**: `{ "success": true, "data": [longitude, latitude] }`
- **Error (`400`)**: Missing or invalid `cityId`.

---

## Telemetry Domain Model

Incoming payloads from WeatherAPI are encapsulated by `Weather` (`src/entity/Weather.ts`), which formats timestamps into 12-hour AM/PM strings and computes derived classifications:

| Classification | Source Metric | Thresholds / Mapping |
| :--- | :--- | :--- |
| **Wind Category** | `windSpeedKph` | `< 12` Calm · `< 20` Light · `< 32` Moderate · `< 50` Fresh · `< 62` Strong · `>= 62` Severe |
| **UV Risk** | `uvIndex` | `< 3` Low · `< 6` Moderate · `< 8` High · `< 11` Very High · `>= 11` Extreme |
| **Air Quality Level** | `gbDefraIndex` | `1` Good · `2` Fair · `3` Moderate · `4` Poor · `5` Very Poor · `6` Severe |

---

## Application Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── coordinates/[...cityId]/route.ts   # Mapbox coordinate retrieval proxy
│   │   ├── ping/route.ts                      # Health check endpoint
│   │   └── weather/[...city]/route.ts         # WeatherAPI proxy & normalization
│   ├── privacy/page.tsx                       # Privacy policy route
│   ├── terms/page.tsx                         # Terms & conditions route
│   ├── error.tsx                              # Telemetry pipeline fault boundary
│   ├── not-found.tsx                          # 404 unmapped target page
│   ├── layout.tsx                             # Root layout, Geist font, providers & analytics
│   └── page.tsx                               # Main telemetry dashboard
├── components/
│   ├── map/WeatherMap.tsx                     # Leaflet map, themes, radar circles & controls
│   ├── own/                                   # Dashboard modules (Header, SearchForm,
│   │                                          # WeatherDetails, ExtendedTelemetrySection,
│   │                                          # ForecastDeck, PinnedCitiesBar, MapSection,
│   │                                          # UnitToggle, TermTooltip, Footer)
│   ├── providers/                             # LenisProvider & ReduxProvider (PersistGate)
│   └── ui/                                    # Base primitives (neon-loader, skeleton,
│                                              # spinner, tooltip, progress-bar)
├── data/
│   ├── design/DESIGN-bmw-m.md                 # Motorsport telemetry design specification
│   ├── testData/weather.json                  # Development fixture payload
│   └── telemetryGlossary.ts                   # 13 meteorological glossary definitions
├── entity/Weather.ts                          # Weather domain model & derived getters
├── helpers/                                   # Zod response envelope & error formatter
├── hooks/                                     # useCityCache, useWeatherCache, useFavorites, useUnit
├── redux/                                     # city, weather, favorites, unit slices
├── services/                                  # getWeather, getSuggestions, getCoordinates
├── types/                                     # TypeScript contracts for Weather & Mapbox APIs
└── store.ts                                   # Redux store & redux-persist configuration
```

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js `16.2.12` (App Router, React Compiler), React `19.2.4`, TypeScript `5` |
| **Styling & UI** | Tailwind CSS `v4`, shadcn/ui, Base UI, Material UI, Lucide React, Motion, Lenis |
| **Mapping & Geocoding** | Leaflet `1.9.4`, React-Leaflet `5.0.0`, CartoDB Basemaps, Mapbox Search Box API |
| **State & Validation** | Redux Toolkit `2.12`, Redux Persist `6.0`, React Hook Form, Zod `4.4`, Axios `1.19` |
| **Meteorology & Telemetry** | WeatherAPI (`current.json` + AQI), Vercel Analytics |

---

## Routes & Legal

- `/` — Primary meteorological telemetry dashboard and tactical radar console
- `/privacy` — Privacy policy detailing on-demand geolocation and local browser cache usage
- `/terms` — Terms & conditions and meteorological disclaimer

Licensed under the [MIT License](./LICENSE) — Copyright © 2026 Akarshan Chakraborty ([akarshan.me](https://akarshan.me)).
