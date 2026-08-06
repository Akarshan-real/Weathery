'use client'

import { useDispatch, useSelector } from 'react-redux'
import { setWeatherForCity, removeCityWeather } from '@/redux/index'
import { Weather } from '@/entity/Weather'
import { RootState } from '@/store'

export function useWeatherCache() {
  const dispatch = useDispatch()
  
  const weatherMap = useSelector((state: RootState) => state.weather.weatherMap)

  const getCityWeather = (cityName: string) => {
    return weatherMap[cityName] || null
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