'use client';

import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit, setUnit, UnitType } from '@/redux/unit.slice';
import { RootState } from '@/store';

export function useUnit() {
  const dispatch = useDispatch();
  const unit = useSelector((state: RootState) => state.unit?.unit ?? 'C');

  const handleToggle = () => {
    dispatch(toggleUnit());
  };

  const handleSetUnit = (newUnit: UnitType) => {
    dispatch(setUnit(newUnit));
  };

  const formatTemp = (celsius?: number, fahrenheit?: number) => {
    if (celsius === undefined || celsius === null) return '--°';
    if (unit === 'F') {
      const f = fahrenheit ?? Math.round((celsius * 9) / 5 + 32);
      return `${Math.round(f)}°F`;
    }
    return `${Math.round(celsius)}°C`;
  };

  return {
    unit,
    toggleUnit: handleToggle,
    setUnit: handleSetUnit,
    formatTemp,
  };
}
