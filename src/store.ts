import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { weatherReducer, cityReducer, favoritesReducer, unitReducer } from "@/redux/index"

// 1. Combine reducers
const rootReducer = combineReducers({
  weather: weatherReducer,
  city: cityReducer,
  favorites: favoritesReducer,
  unit: unitReducer,
})

// 2. Persist configuration
const persistConfig = {
  key: 'weatherApp',
  version: 1,
  storage,
  whitelist: ['weather', 'city', 'favorites', 'unit'],
}

// 3. Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// 4. Configure Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore redux-persist action types to avoid console warnings
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch