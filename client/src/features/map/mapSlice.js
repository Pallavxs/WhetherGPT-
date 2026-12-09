import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getCurrentWeatherRequest } from '../../services/weather.service.js';

export const DEFAULT_MAP_CENTER = [23.2599, 77.4126];
export const DEFAULT_MAP_ZOOM = 6;

const DEFAULT_MARKERS = [
  {
    id: '23.2599,77.4126',
    name: 'Bhopal',
    region: 'Madhya Pradesh',
    country: 'India',
    latitude: 23.2599,
    longitude: 77.4126,
    weather: null,
  },
];

export const fetchLocationWeather = createAsyncThunk(
  'map/fetchLocationWeather',
  async (
    { latitude, longitude, name = null, region = null, country = null, addAsMarker = false },
    { rejectWithValue }
  ) => {
    try {
      const response = await getCurrentWeatherRequest({ latitude, longitude });
      return {
        id: `${Number(latitude).toFixed(4)},${Number(longitude).toFixed(4)}`,
        name,
        region,
        country,
        latitude: Number(latitude),
        longitude: Number(longitude),
        weather: response.data.current,
        addAsMarker,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  markers: DEFAULT_MARKERS,
  selectedMarker: DEFAULT_MARKERS[0],
  mapCenter: DEFAULT_MAP_CENTER,
  zoom: DEFAULT_MAP_ZOOM,
  selectedCoordinates: {
    latitude: DEFAULT_MAP_CENTER[0],
    longitude: DEFAULT_MAP_CENTER[1],
  },
  loading: false,
  error: null,
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    addMarker(state, action) {
      const incoming = action.payload;
      const id =
        incoming.id ||
        `${Number(incoming.latitude).toFixed(4)},${Number(incoming.longitude).toFixed(4)}`;
      const existing = state.markers.find(
        (m) =>
          Math.abs(m.latitude - incoming.latitude) < 0.01 &&
          Math.abs(m.longitude - incoming.longitude) < 0.01
      );
      if (!existing) {
        const marker = { ...incoming, id };
        state.markers.push(marker);
        state.selectedMarker = marker;
      } else {
        existing.weather = incoming.weather || existing.weather;
        state.selectedMarker = existing;
      }
    },
    removeMarker(state, action) {
      const id = action.payload;
      state.markers = state.markers.filter((m) => m.id !== id);
      if (state.selectedMarker?.id === id) {
        state.selectedMarker = state.markers[0] || null;
      }
    },
    selectMarker(state, action) {
      const marker = action.payload;
      state.selectedMarker = marker;
      if (marker) {
        state.mapCenter = [marker.latitude, marker.longitude];
        state.selectedCoordinates = {
          latitude: marker.latitude,
          longitude: marker.longitude,
        };
      }
    },
    setMapCenter(state, action) {
      state.mapCenter = action.payload;
    },
    setZoom(state, action) {
      state.zoom = action.payload;
    },
    resetMapView(state) {
      state.mapCenter = DEFAULT_MAP_CENTER;
      state.zoom = DEFAULT_MAP_ZOOM;
    },
    clearMapError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocationWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLocationWeather.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload;

        state.selectedCoordinates = {
          latitude: payload.latitude,
          longitude: payload.longitude,
        };

        const existing = state.markers.find(
          (m) =>
            Math.abs(m.latitude - payload.latitude) < 0.01 &&
            Math.abs(m.longitude - payload.longitude) < 0.01
        );

        const nextSelection = {
          id: existing ? existing.id : payload.id,
          name: payload.name || existing?.name || 'Selected Location',
          region: payload.region ?? existing?.region ?? null,
          country: payload.country ?? existing?.country ?? null,
          latitude: payload.latitude,
          longitude: payload.longitude,
          weather: payload.weather,
        };

        if (existing) {
          existing.weather = payload.weather;
          if (payload.name) existing.name = payload.name;
        } else if (payload.addAsMarker) {
          state.markers.push(nextSelection);
        }

        state.selectedMarker = nextSelection;
      })
      .addCase(fetchLocationWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to retrieve weather for location';
      });
  },
});

export const {
  addMarker,
  removeMarker,
  selectMarker,
  setMapCenter,
  setZoom,
  resetMapView,
  clearMapError,
} = mapSlice.actions;

export const selectMapMarkers = (state) => state.map.markers;
export const selectSelectedMarker = (state) => state.map.selectedMarker;
export const selectMapCenter = (state) => state.map.mapCenter;
export const selectMapZoom = (state) => state.map.zoom;
export const selectMapCoordinates = (state) => state.map.selectedCoordinates;
export const selectMapLoading = (state) => state.map.loading;
export const selectMapError = (state) => state.map.error;

export default mapSlice.reducer;
