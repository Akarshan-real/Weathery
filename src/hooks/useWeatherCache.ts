'use client'

import { useDispatch, useSelector } from 'react-redux'
import { setWeatherForCity, removeCityWeather } from '@/redux/index'
import { Weather } from '@/entity/Weather'
import { RootState } from '@/store'

export function useWeatherCache() {
  const dispatch = useDispatch()
  
  const weatherMap = useSelector((state: RootState) => state.weather.weatherMap)

  const getCityWeather = (cityName: string) => {
    if (!cityName) return null;
    if (weatherMap[cityName]) return weatherMap[cityName];
    const lower = cityName.toLowerCase().trim();
    const entry = Object.entries(weatherMap).find(([k]) => k.toLowerCase().trim() === lower);
    return entry ? entry[1] : null;
  }

  const setCityWeather = (cityName: string, data: Weather) => {
    dispatch(setWeatherForCity({ cityName, data }))
  }

  const deleteCityWeather = (cityName: string) => {
    dispatch(removeCityWeather(cityName))
  }

  return {
    weatherMap,
    getCityWeather,
    setCityWeather,
    deleteCityWeather,
  }
}