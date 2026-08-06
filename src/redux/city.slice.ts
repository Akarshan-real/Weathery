import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface SearchHistoryItem {
  name: string;
  coords?: { lat: number; lon: number } | null;
  timestamp: number;
}

export interface CityState {
  city: string | null;
  coords: { lat: number; lon: number } | null;
  history: SearchHistoryItem[];
}

const initialState: CityState = {
  city: null,
  coords: null,
  history: [],
};

export const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {
    setCityCache: (
      state: CityState,
      action: PayloadAction<{ cityName: string; coords?: { lat: number; lon: number } | null }>
    ) => {
      const { cityName, coords } = action.payload;
      state.city = cityName;
      state.coords = coords || null;

      // Don't add raw lat/lon coordinate queries (e.g. "22.87,88.01") to history dropdown
      if (cityName && !cityName.includes(",")) {
        const cleanName = cityName.trim();
        const existingHistory = state.history || [];
        const filtered = existingHistory.filter(
          (item) => item.name.toLowerCase() !== cleanName.toLowerCase()
        );
        state.history = [
          { name: cleanName, coords: coords || null, timestamp: Date.now() },
          ...filtered,
        ].slice(0, 3);
      }
    },
    removeCityCache: (state: CityState) => {
      state.city = null;
      state.coords = null;
    },
    clearHistory: (state: CityState) => {
      state.history = [];
    },
  },
});