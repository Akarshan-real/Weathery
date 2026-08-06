import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface CityState {
    city: string | null,
    coords: { lat: number; lon: number } | null,
}

const initialState: CityState = {
    city: null,
    coords: null
}

export const citySlice = createSlice({
    name: 'city',
    initialState,
    reducers: {
        setCityCache: (
            state: CityState,
            action: PayloadAction<{ cityName: string; coords?: { lat: number; lon: number } | null }>
        ) => {
            state.city = action.payload.cityName;
            state.coords = action.payload.coords || null;
        },
        removeCityCache: (
            state: CityState
        ) => {
            state.city = null;
            state.coords = null;
        }
    },
})