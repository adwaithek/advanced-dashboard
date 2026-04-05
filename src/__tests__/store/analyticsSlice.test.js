import analyticsReducer, { setPeriod } from '../../store/slices/analyticsSlice';

describe('analyticsSlice reducers', () => {
  test('should return initial state', () => {
    const state = analyticsReducer(undefined, { type: 'unknown' });
    expect(state.period).toBe('7d');
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.overview).toEqual({ totalUsers: 0, activeUsers: 0, revenue: 0, growth: 0 });
  });

  test('setPeriod should update period', () => {
    const state = analyticsReducer(undefined, setPeriod('30d'));
    expect(state.period).toBe('30d');
  });

  test('setPeriod to 90d', () => {
    const state = analyticsReducer(undefined, setPeriod('90d'));
    expect(state.period).toBe('90d');
  });
});
