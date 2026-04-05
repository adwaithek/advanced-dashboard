import { render } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import authReducer from '../store/slices/authSlice';
import usersReducer from '../store/slices/usersSlice';
import analyticsReducer from '../store/slices/analyticsSlice';
import themeReducer from '../store/slices/themeSlice';

const theme = createTheme();

const defaultPreloadedState = {
  auth: {
    user: { id: 1, name: 'Test Admin', email: 'admin@company.com', role: 'admin' },
    token: 'fake-jwt-token',
    isAuthenticated: true,
    loading: false,
    error: null,
  },
  users: {
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
    loading: false,
    error: null,
    filters: { search: '', role: '', status: '', sortBy: 'name', sortOrder: 'asc' },
  },
  analytics: {
    overview: { totalUsers: 12500, activeUsers: 8500, revenue: 125000, growth: 12.5 },
    revenueChart: [],
    userActivityChart: [],
    trafficSources: [],
    topProducts: [],
    period: '7d',
    loading: false,
    error: null,
  },
  theme: { mode: 'light' },
};

export function renderWithProviders(
  ui,
  {
    preloadedState = {},
    route = '/',
    ...renderOptions
  } = {}
) {
  const mergedState = {
    ...defaultPreloadedState,
    ...preloadedState,
    auth: { ...defaultPreloadedState.auth, ...preloadedState.auth },
    users: { ...defaultPreloadedState.users, ...preloadedState.users },
    analytics: { ...defaultPreloadedState.analytics, ...preloadedState.analytics },
    theme: { ...defaultPreloadedState.theme, ...preloadedState.theme },
  };

  const store = configureStore({
    reducer: {
      auth: authReducer,
      users: usersReducer,
      analytics: analyticsReducer,
      theme: themeReducer,
    },
    preloadedState: mergedState,
  });

  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={[route]}>
            {children}
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}
