import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  getAirQualityRequest,
  getCurrentWeatherRequest,
  getHistoricalWeatherRequest,
  getWeatherForecastRequest,
  searchCitiesRequest,
} from '../../services/weather.service.js';

export const searchCities = createAsyncThunk(
  'weather/searchCities',
  async (query, { rejectWithValue }) => {
    try {
      const response = await searchCitiesRequest(query);
      return response.data.results;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCurrentWeather = createAsyncThunk(
  'weather/fetchCurrentWeather',
  async ({ latitude, longitude }, { rejectWithValue }) => {
    try {
      const response = await getCurrentWeatherRequest({ latitude, longitude });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => !getState().weather.loading.current,
  }
);

export const fetchWeatherForecast = createAsyncThunk(
  'weather/fetchWeatherForecast',
  async ({ latitude, longitude, days = 7 }, { rejectWithValue }) => {
    try {
      const response = await getWeatherForecastRequest({ latitude, longitude, days });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => !getState().weather.loading.forecast,
  }
);

export const fetchHistoricalWeather = createAsyncThunk(
  'weather/fetchHistoricalWeather',
  async ({ latitude, longitude, startDate, endDate }, { rejectWithValue }) => {
    try {
      const response = await getHistoricalWeatherRequest({
        latitude,
        longitude,
        startDate,
        endDate,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => !getState().weather.loading.history,
  }
);

export const fetchAirQuality = createAsyncThunk(
  'weather/fetchAirQuality',
  async ({ latitude, longitude }, { rejectWithValue }) => {
    try {
      const response = await getAirQualityRequest({ latitude, longitude });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    condition: (_, { getState }) => !getState().weather.loading.airQuality,
  }
);

const DEFAULT_LOCATION = {
  name: 'Bhopal',
  region: 'Madhya Pradesh',
  country: 'India',
  latitude: 23.2599,
  longitude: 77.4126,
};

const initialState = {
  searchResults: [],
  selectedLocation: DEFAULT_LOCATION,
  current: null,
  forecast: null,
  history: null,
  airQuality: null,
  loading: {
    search: false,
    current: false,
    forecast: false,
    history: false,
    airQuality: false,
  },
  error: {
    search: null,
    current: null,
    forecast: null,
    history: null,
    airQuality: null,
  },
};

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setSelectedLocation(state, action) {
      state.selectedLocation = action.payload;
    },
    clearSearchResults(state) {
      state.searchResults = [];
      state.error.search = null;
    },
    clearWeatherErrors(state) {
      state.error = { ...initialState.error };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchCities.pending, (state) => {
        state.loading.search = true;
        state.error.search = null;
      })
      .addCase(searchCities.fulfilled, (state, action) => {
        state.loading.search = false;
        state.searchResults = action.payload;
      })
      .addCase(searchCities.rejected, (state, action) => {
        state.loading.search = false;
        state.error.search = action.payload || 'City search failed';
      })
      .addCase(fetchCurrentWeather.pending, (state) => {
        state.loading.current = true;
        state.error.current = null;
      })
      .addCase(fetchCurrentWeather.fulfilled, (state, action) => {
        state.loading.current = false;
        state.current = action.payload;
      })
      .addCase(fetchCurrentWeather.rejected, (state, action) => {
        state.loading.current = false;
        state.error.current = action.payload || 'Failed to load current weather';
      })
      .addCase(fetchWeatherForecast.pending, (state) => {
        state.loading.forecast = true;
        state.error.forecast = null;
      })
      .addCase(fetchWeatherForecast.fulfilled, (state, action) => {
        state.loading.forecast = false;
        state.forecast = action.payload;
      })
      .addCase(fetchWeatherForecast.rejected, (state, action) => {
        state.loading.forecast = false;
        state.error.forecast = action.payload || 'Failed to load forecast';
      })
      .addCase(fetchHistoricalWeather.pending, (state) => {
        state.loading.history = true;
        state.error.history = null;
      })
      .addCase(fetchHistoricalWeather.fulfilled, (state, action) => {
        state.loading.history = false;
        state.history = action.payload;
      })
      .addCase(fetchHistoricalWeather.rejected, (state, action) => {
        state.loading.history = false;
        state.error.history = action.payload || 'Failed to load historical weather';
      })
      .addCase(fetchAirQuality.pending, (state) => {
        state.loading.airQuality = true;
        state.error.airQuality = null;
      })
      .addCase(fetchAirQuality.fulfilled, (state, action) => {
        state.loading.airQuality = false;
        state.airQuality = action.payload;
      })
      .addCase(fetchAirQuality.rejected, (state, action) => {
        state.loading.airQuality = false;
        state.error.airQuality = action.payload || 'Failed to load air quality';
      });
  },
});

export const { setSelectedLocation, clearSearchResults, clearWeatherErrors } =
  weatherSlice.actions;

export const selectSearchResults = (state) => state.weather.searchResults;
export const selectSelectedLocation = (state) => state.weather.selectedLocation;
export const selectCurrentWeather = (state) => state.weather.current;
export const selectWeatherForecast = (state) => state.weather.forecast;
export const selectHistoricalWeather = (state) => state.weather.history;
export const selectAirQuality = (state) => state.weather.airQuality;
export const selectWeatherLoading = (state) => state.weather.loading;
export const selectWeatherError = (state) => state.weather.error;

export default weatherSlice.reducer;
