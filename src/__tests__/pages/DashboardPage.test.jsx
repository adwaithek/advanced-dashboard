import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderWithProviders } from '../testUtils';
import DashboardPage from '../../pages/DashboardPage';

// Mock recharts to avoid canvas issues in test environment
jest.mock('recharts', () => {
  const Original = jest.requireActual('recharts');
  return {
    ...Original,
    ResponsiveContainer: ({ children }) => <div data-testid="responsive-container">{children}</div>,
  };
});

describe('DashboardPage', () => {
  test('renders page title', () => {
    renderWithProviders(<DashboardPage />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  test('renders stat cards with overview data', () => {
    renderWithProviders(<DashboardPage />, {
      preloadedState: {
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
      },
    });
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('Active Users')).toBeInTheDocument();
    expect(screen.getByText('Revenue')).toBeInTheDocument();
    expect(screen.getByText('Growth')).toBeInTheDocument();
  });

  test('shows skeletons when loading', () => {
    const { container } = renderWithProviders(<DashboardPage />, {
      preloadedState: {
        analytics: {
          overview: { totalUsers: 0, activeUsers: 0, revenue: 0, growth: 0 },
          revenueChart: [],
          userActivityChart: [],
          trafficSources: [],
          topProducts: [],
          period: '7d',
          loading: true,
          error: null,
        },
      },
    });
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  test('shows error alert on error', () => {
    renderWithProviders(<DashboardPage />, {
      preloadedState: {
        analytics: {
          overview: { totalUsers: 0, activeUsers: 0, revenue: 0, growth: 0 },
          revenueChart: [],
          userActivityChart: [],
          trafficSources: [],
          topProducts: [],
          period: '7d',
          loading: false,
          error: 'Failed to load data',
        },
      },
    });
    expect(screen.getByText('Failed to load data')).toBeInTheDocument();
    expect(screen.getByText('Retry')).toBeInTheDocument();
  });

  test('renders chart titles when data is loaded', () => {
    renderWithProviders(<DashboardPage />, {
      preloadedState: {
        analytics: {
          overview: { totalUsers: 12500, activeUsers: 8500, revenue: 125000, growth: 12.5 },
          revenueChart: [{ date: 'Jan 1', revenue: 5000, profit: 2000 }],
          userActivityChart: [{ date: 'Jan 1', activeUsers: 300, newUsers: 20 }],
          trafficSources: [],
          topProducts: [],
          period: '7d',
          loading: false,
          error: null,
        },
      },
    });
    expect(screen.getByText('Revenue Overview')).toBeInTheDocument();
    expect(screen.getByText('User Activity')).toBeInTheDocument();
  });
});
