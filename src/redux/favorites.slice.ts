import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  pinnedCities: string[];
}

const initialState: FavoritesState = {
  pinnedCities: ["Tarakeswar", "Kolkata"],
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    togglePinCity: (state, action: PayloadAction<string>) => {
      const city = action.payload;
      const index = state.pinnedCities.findIndex((c) => c.toLowerCase() === city.toLowerCase());
      if (index >= 0) {
        state.pinnedCities.splice(index, 1);
      } else {
        state.pinnedCities.push(city);
      }
    },
    removePinCity: (state, action: PayloadAction<string>) => {
      state.pinnedCities = state.pinnedCities.filter((c) => c.toLowerCase() !== action.payload.toLowerCase());
    },
  },
});

export const { togglePinCity, removePinCity } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
