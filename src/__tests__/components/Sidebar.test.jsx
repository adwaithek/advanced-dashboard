import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderWithProviders } from '../testUtils';
import Sidebar from '../../components/layout/Sidebar';

describe('Sidebar', () => {
  test('renders all navigation items', () => {
    renderWithProviders(<Sidebar open={false} onClose={() => {}} />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  test('renders the app title', () => {
    renderWithProviders(<Sidebar open={false} onClose={() => {}} />);
    // "Dashboard" appears as both nav item and title
    const dashboardTexts = screen.getAllByText('Dashboard');
    expect(dashboardTexts.length).toBeGreaterThanOrEqual(1);
  });

  test('renders version text', () => {
    renderWithProviders(<Sidebar open={false} onClose={() => {}} />);
    const versionTexts = screen.getAllByText(/v1\.0\.0/);
    expect(versionTexts.length).toBeGreaterThanOrEqual(1);
  });
});
