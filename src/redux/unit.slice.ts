import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UnitType = 'C' | 'F';

interface UnitState {
  unit: UnitType;
}

const initialState: UnitState = {
  unit: 'C',
};

export const unitSlice = createSlice({
  name: 'unit',
  initialState,
  reducers: {
    setUnit: (state, action: PayloadAction<UnitType>) => {
      state.unit = action.payload;
    },
    toggleUnit: (state) => {
      state.unit = state.unit === 'C' ? 'F' : 'C';
    },
  },
});

export const { setUnit, toggleUnit } = unitSlice.actions;
export const unitReducer = unitSlice.reducer;
