import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchHealthStatus } from '../../services/system.service.js';

export const checkSystemHealth = createAsyncThunk(
  'system/checkHealth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchHealthStatus();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  health: null,
  status: 'idle',
  error: null,
};

const systemSlice = createSlice({
  name: 'system',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checkSystemHealth.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(checkSystemHealth.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.health = action.payload;
      })
      .addCase(checkSystemHealth.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Unable to reach backend API';
      });
  },
});

export const selectSystemHealth = (state) => state.system.health;
export const selectSystemStatus = (state) => state.system.status;
export const selectSystemError = (state) => state.system.error;

export default systemSlice.reducer;
