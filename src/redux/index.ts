import { weatherSlice } from "./weather.slice";
import { citySlice } from "./city.slice";
import { favoritesSlice } from "./favorites.slice";
import { unitSlice } from "./unit.slice";

export const { setWeatherForCity, removeCityWeather } = weatherSlice.actions;
export const weatherReducer = weatherSlice.reducer;

export const { setCityCache, removeCityCache } = citySlice.actions;
export const cityReducer = citySlice.reducer;

export const { togglePinCity, removePinCity } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;

export const { setUnit, toggleUnit } = unitSlice.actions;
export const unitReducer = unitSlice.reducer;
