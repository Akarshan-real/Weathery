'use client'

import { useDispatch, useSelector } from 'react-redux'
import { setCityCache, removeCityCache } from '@/redux/index'
import { RootState } from '@/store'

export function useCityCache() {
    const dispatch = useDispatch()

    const city = useSelector((state: RootState) => state.city.city)
    const coords = useSelector((state: RootState) => state.city.coords)
    const history = useSelector((state: RootState) => state.city.history || [])

    const getCity = () => {
        return city;
    }

    const setCity = (cityName: string, coords?: { lat: number; lon: number } | null) => {
        dispatch(setCityCache({ cityName, coords }))
    }

    const deleteCity = () => {
        dispatch(removeCityCache())
    }

    return {
        city,
        coords,
        history,
        getCity,
        setCity,
        deleteCity,
    }
}
