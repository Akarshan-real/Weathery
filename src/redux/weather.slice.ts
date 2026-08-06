import { Weather } from '@/entity/Weather'
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface WeatherState {
    weatherMap: Record<string, Weather & { _fetchedAt?: number }>,
}

const initialState: WeatherState = {
    weatherMap: {}
}

export const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
        setWeatherForCity: (
            state: WeatherState,
            action: PayloadAction<{ cityName: string; data: Weather }>
        ) => {
            const { cityName, data } = action.payload;

            state.weatherMap[cityName] = { ...data, _fetchedAt: Date.now() } as Weather & { _fetchedAt?: number };
        },

        removeCityWeather: (state, action: PayloadAction<string>) => {
            delete state.weatherMap[action.payload]
        },
    },
})
