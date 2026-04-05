import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../testUtils';
import SettingsPage from '../../pages/SettingsPage';

describe('SettingsPage', () => {
  test('renders page title', () => {
    renderWithProviders(<SettingsPage />);
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  test('renders user profile card', () => {
    renderWithProviders(<SettingsPage />);
    expect(screen.getByText('Test Admin')).toBeInTheDocument();
    expect(screen.getByText('admin@company.com')).toBeInTheDocument();
    expect(screen.getByText('admin')).toBeInTheDocument();
  });

  test('renders user avatar initials', () => {
    renderWithProviders(<SettingsPage />);
    expect(screen.getByText('TA')).toBeInTheDocument();
  });

  test('renders preferences section', () => {
    renderWithProviders(<SettingsPage />);
    expect(screen.getByText('Preferences')).toBeInTheDocument();
    expect(screen.getByText('Email Notifications')).toBeInTheDocument();
    expect(screen.getByText('Push Notifications')).toBeInTheDocument();
    expect(screen.getByText('Dark Mode')).toBeInTheDocument();
    expect(screen.getByText('Two-Factor Authentication')).toBeInTheDocument();
  });

  test('dark mode toggle changes theme', async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<SettingsPage />);
    expect(store.getState().theme.mode).toBe('light');

    const darkModeSwitch = screen.getByText('Dark Mode').closest('li').querySelector('input[type="checkbox"]');
    await user.click(darkModeSwitch);
    expect(store.getState().theme.mode).toBe('dark');
  });
});
