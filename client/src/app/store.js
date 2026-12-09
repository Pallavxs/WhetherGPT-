import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import chatReducer from '../features/chat/chatSlice.js';
import comparisonReducer from '../features/comparison/comparisonSlice.js';
import mapReducer from '../features/map/mapSlice.js';
import systemReducer from '../features/system/systemSlice.js';
import weatherReducer from '../features/weather/weatherSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    comparison: comparisonReducer,
    map: mapReducer,
    system: systemReducer,
    weather: weatherReducer,
  },
});
