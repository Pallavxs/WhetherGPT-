import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import systemReducer from '../features/system/systemSlice.js';
import weatherReducer from '../features/weather/weatherSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    system: systemReducer,
    weather: weatherReducer,
  },
});
