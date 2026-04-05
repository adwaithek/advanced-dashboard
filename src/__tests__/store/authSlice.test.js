import authReducer, { logout, clearAuthError } from '../../store/slices/authSlice';

describe('authSlice reducers', () => {
  const loggedInState = {
    user: { id: 1, name: 'Admin', email: 'admin@test.com', role: 'admin' },
    token: 'some-token',
    isAuthenticated: true,
    loading: false,
    error: null,
  };

  test('should return initial state', () => {
    const state = authReducer(undefined, { type: 'unknown' });
    expect(state).toHaveProperty('isAuthenticated');
    expect(state).toHaveProperty('user');
    expect(state).toHaveProperty('token');
    expect(state).toHaveProperty('loading');
    expect(state).toHaveProperty('error');
  });

  test('logout should clear auth state', () => {
    const state = authReducer(loggedInState, logout());
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.error).toBeNull();
  });

  test('clearAuthError should clear error', () => {
    const errorState = { ...loggedInState, error: 'Something failed' };
    const state = authReducer(errorState, clearAuthError());
    expect(state.error).toBeNull();
  });
});
