import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { compareCitiesRequest } from '../../services/weather.service.js';

const DEFAULT_CITIES = [
  {
    name: 'Bhopal',
    region: 'Madhya Pradesh',
    country: 'India',
    latitude: 23.2599,
    longitude: 77.4126,
  },
  {
    name: 'New Delhi',
    region: 'Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.209,
  },
];

export const fetchComparisonData = createAsyncThunk(
  'comparison/fetchComparisonData',
  async (cities, { rejectWithValue }) => {
    try {
      if (!Array.isArray(cities) || cities.length === 0) {
        return [];
      }
      const response = await compareCitiesRequest(cities);
      return response.data.comparisons;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  cities: DEFAULT_CITIES,
  comparisons: [],
  loading: false,
  error: null,
};

const comparisonSlice = createSlice({
  name: 'comparison',
  initialState,
  reducers: {
    addCity(state, action) {
      if (state.cities.length >= 4) return;
      const incoming = action.payload;
      const exists = state.cities.some(
        (c) =>
          Math.abs(c.latitude - incoming.latitude) < 0.01 &&
          Math.abs(c.longitude - incoming.longitude) < 0.01
      );
      if (!exists) {
        state.cities.push(incoming);
      }
    },
    removeCity(state, action) {
      const { latitude, longitude } = action.payload;
      state.cities = state.cities.filter(
        (c) => !(c.latitude === latitude && c.longitude === longitude)
      );
      state.comparisons = state.comparisons.filter(
        (item) => !(item.city.latitude === latitude && item.city.longitude === longitude)
      );
    },
    clearComparisonError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComparisonData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComparisonData.fulfilled, (state, action) => {
        state.loading = false;
        state.comparisons = action.payload;
      })
      .addCase(fetchComparisonData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load city comparison';
      });
  },
});

export const { addCity, removeCity, clearComparisonError } = comparisonSlice.actions;

export const selectComparisonCities = (state) => state.comparison.cities;
export const selectComparisons = (state) => state.comparison.comparisons;
export const selectComparisonLoading = (state) => state.comparison.loading;
export const selectComparisonError = (state) => state.comparison.error;

export default comparisonSlice.reducer;
