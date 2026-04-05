import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderWithProviders } from '../testUtils';
import AnalyticsPage from '../../pages/AnalyticsPage';

jest.mock('recharts', () => {
  const Original = jest.requireActual('recharts');
  return {
    ...Original,
    ResponsiveContainer: ({ children }) => <div data-testid="responsive-container">{children}</div>,
  };
});

const analyticsState = {
  analytics: {
    overview: { totalUsers: 14000, activeUsers: 9500, revenue: 160000, growth: 15.2 },
    revenueChart: [{ date: 'Jan 1', revenue: 5000, expenses: 2000, profit: 3000 }],
    userActivityChart: [{ date: 'Jan 1', activeUsers: 400, sessions: 1200 }],
    trafficSources: [
      { name: 'Direct', value: 3000, color: '#1976d2' },
      { name: 'Organic', value: 5000, color: '#2e7d32' },
    ],
    topProducts: [
      { name: 'Pro Plan', sales: 500, revenue: 25000 },
      { name: 'Enterprise', sales: 80, revenue: 80000 },
    ],
    period: '7d',
    loading: false,
    error: null,
  },
};

describe('AnalyticsPage', () => {
  test('renders page title', () => {
    renderWithProviders(<AnalyticsPage />, { preloadedState: analyticsState });
    expect(screen.getByText('Analytics')).toBeInTheDocument();
  });

  test('renders period toggle buttons', () => {
    renderWithProviders(<AnalyticsPage />, { preloadedState: analyticsState });
    expect(screen.getByText('7 Days')).toBeInTheDocument();
    expect(screen.getByText('30 Days')).toBeInTheDocument();
    expect(screen.getByText('90 Days')).toBeInTheDocument();
  });

  test('renders stat cards', () => {
    renderWithProviders(<AnalyticsPage />, { preloadedState: analyticsState });
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('Active Users')).toBeInTheDocument();
    expect(screen.getByText('Revenue')).toBeInTheDocument();
    expect(screen.getByText('Growth Rate')).toBeInTheDocument();
  });

  test('renders chart section titles', () => {
    renderWithProviders(<AnalyticsPage />, { preloadedState: analyticsState });
    expect(screen.getByText('Revenue & Expenses')).toBeInTheDocument();
    expect(screen.getByText('Traffic Sources')).toBeInTheDocument();
    expect(screen.getByText('User Activity Trends')).toBeInTheDocument();
    expect(screen.getByText('Top Products')).toBeInTheDocument();
  });

  test('renders top products table', () => {
    renderWithProviders(<AnalyticsPage />, { preloadedState: analyticsState });
    expect(screen.getByText('Pro Plan')).toBeInTheDocument();
    expect(screen.getByText('Enterprise')).toBeInTheDocument();
  });

  test('shows error alert on error', () => {
    renderWithProviders(<AnalyticsPage />, {
      preloadedState: {
        analytics: { ...analyticsState.analytics, error: 'Analytics unavailable' },
      },
    });
    expect(screen.getByText('Analytics unavailable')).toBeInTheDocument();
  });
});
