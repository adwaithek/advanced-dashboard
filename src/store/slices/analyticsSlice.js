import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { generateAnalyticsData } from '../../utils/mockData';

export const fetchAnalytics = createAsyncThunk(
  'analytics/fetchAnalytics',
  async (period = '7d', { rejectWithValue }) => {
    try {
      const response = await api.get('/analytics', { params: { period } });
      return response.data;
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.response?.status === 404) {
        return generateAnalyticsData(period);
      }
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch analytics');
    }
  }
);

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    overview: { totalUsers: 0, activeUsers: 0, revenue: 0, growth: 0 },
    revenueChart: [],
    userActivityChart: [],
    trafficSources: [],
    topProducts: [],
    period: '7d',
    loading: false,
    error: null,
  },
  reducers: {
    setPeriod(state, action) {
      state.period = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.overview = action.payload.overview;
        state.revenueChart = action.payload.revenueChart;
        state.userActivityChart = action.payload.userActivityChart;
        state.trafficSources = action.payload.trafficSources;
        state.topProducts = action.payload.topProducts;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setPeriod } = analyticsSlice.actions;
export default analyticsSlice.reducer;
