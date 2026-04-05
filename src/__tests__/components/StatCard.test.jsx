import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import StatCard from '../../components/common/StatCard';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const theme = createTheme();

function renderStatCard(props) {
  return render(
    <ThemeProvider theme={theme}>
      <StatCard {...props} />
    </ThemeProvider>
  );
}

describe('StatCard', () => {
  test('renders title and value', () => {
    renderStatCard({ title: 'Total Users', value: '12,500' });
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('12,500')).toBeInTheDocument();
  });

  test('shows positive change with + prefix', () => {
    renderStatCard({ title: 'Revenue', value: '$125K', change: 8.2, changeLabel: 'vs last month' });
    expect(screen.getByText('+8.2%')).toBeInTheDocument();
    expect(screen.getByText('vs last month')).toBeInTheDocument();
  });

  test('shows negative change without + prefix', () => {
    renderStatCard({ title: 'Revenue', value: '$80K', change: -3.5, changeLabel: 'vs last month' });
    expect(screen.getByText('-3.5%')).toBeInTheDocument();
  });

  test('renders without change indicator when change is undefined', () => {
    renderStatCard({ title: 'Users', value: '500' });
    expect(screen.queryByText('%')).not.toBeInTheDocument();
  });

  test('renders with icon', () => {
    renderStatCard({ title: 'Growth', value: '15%', icon: TrendingUpIcon });
    expect(screen.getByTestId('TrendingUpIcon')).toBeInTheDocument();
  });
});
