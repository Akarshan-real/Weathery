'use client'

import { useDispatch, useSelector } from 'react-redux'
import { togglePinCity } from '@/redux/index'
import { RootState } from '@/store'

export function useFavorites() {
  const dispatch = useDispatch()
  const pinnedCities = useSelector((state: RootState) => state.favorites?.pinnedCities || [])

  const isPinned = (cityName: string) => {
    if (!cityName) return false;
    return pinnedCities.some((c) => c.toLowerCase() === cityName.toLowerCase());
  }

  const togglePin = (cityName: string) => {
    if (cityName) {
      dispatch(togglePinCity(cityName));
    }
  }

  return {
    pinnedCities,
    isPinned,
    togglePin,
  }
}
