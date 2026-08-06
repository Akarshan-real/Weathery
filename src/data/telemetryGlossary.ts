export interface TelemetryTerm {
  title: string;
  definition: string;
  category: "atmospheric" | "wind" | "air_quality" | "forecast";
}

export const TELEMETRY_GLOSSARY: Record<string, TelemetryTerm> = {
  precipitation: {
    title: "PRECIPITATION",
    definition: "Liquid or solid water (rain, snow, sleet) falling to Earth's surface, measured in millimeters (mm).",
    category: "atmospheric",
  },
  windGust: {
    title: "WIND GUSTS",
    definition: "Sudden, brief surges in wind velocity exceeding the average sustained wind speed by 10+ knots.",
    category: "wind",
  },
  windDirection: {
    title: "WIND DIRECTION",
    definition: "The compass orientation from which wind is originating (e.g. NNE = North-Northeast).",
    category: "wind",
  },
  dewPoint: {
    title: "DEW POINT",
    definition: "The exact temperature to which air must cool at constant pressure to become 100% saturated with water vapor.",
    category: "atmospheric",
  },
  humidity: {
    title: "RELATIVE HUMIDITY",
    definition: "The percentage ratio of current water vapor in the air compared to the maximum vapor capacity at current temperature.",
    category: "atmospheric",
  },
  pressure: {
    title: "BAROMETRIC PRESSURE",
    definition: "The atmospheric force exerted by Earth's atmosphere, measured in hectopascals (hPa). Falling pressure signals stormy weather.",
    category: "atmospheric",
  },
  uvIndex: {
    title: "UV INDEX",
    definition: "Standard scale measuring solar ultraviolet radiation intensity and skin/eye damage risk level (0-10+).",
    category: "atmospheric",
  },
  airQuality: {
    title: "AIR QUALITY INDEX",
    definition: "DEFRA standardized rating (1-10) quantifying ambient air purity and respiratory risk levels.",
    category: "air_quality",
  },
  pm2_5: {
    title: "PM2.5 FINE PARTICULATES",
    definition: "Microscopic airborne particles 2.5 micrometers or smaller that can penetrate deep into lung tissue.",
    category: "air_quality",
  },
  pm10: {
    title: "PM10 COARSE PARTICULATES",
    definition: "Inhalable dust, pollen, and combustion particles 10 micrometers or smaller.",
    category: "air_quality",
  },
  cloudCoverage: {
    title: "CLOUD COVERAGE",
    definition: "The percentage of the sky dome obscured by cloud formations at all altitudes.",
    category: "atmospheric",
  },
  visibility: {
    title: "VISIBILITY",
    definition: "The maximum horizontal distance at which prominent objects can be identified clearly.",
    category: "atmospheric",
  },
  rainChance: {
    title: "RAIN PROBABILITY",
    definition: "Statistical probability percentage (% POP) of measurable precipitation occurring in the local target area.",
    category: "forecast",
  },
};
