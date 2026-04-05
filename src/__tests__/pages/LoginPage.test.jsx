import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../testUtils';
import LoginPage from '../../pages/LoginPage';

describe('LoginPage', () => {
  const unauthState = {
    auth: { isAuthenticated: false, user: null, token: null, loading: false, error: null },
  };

  test('renders login form', () => {
    renderWithProviders(<LoginPage />, { preloadedState: unauthState, route: '/login' });
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByText('Sign in to your dashboard')).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  test('shows demo credentials', () => {
    renderWithProviders(<LoginPage />, { preloadedState: unauthState, route: '/login' });
    expect(screen.getByText(/Demo Credentials/)).toBeInTheDocument();
    expect(screen.getByText(/admin@company.com/)).toBeInTheDocument();
  });

  test('has pre-filled email and password', () => {
    renderWithProviders(<LoginPage />, { preloadedState: unauthState, route: '/login' });
    expect(screen.getByLabelText(/email/i)).toHaveValue('admin@company.com');
    expect(screen.getByLabelText(/password/i)).toHaveValue('admin123');
  });

  test('password visibility toggle works', async () => {
    const user = userEvent.setup();
    renderWithProviders(<LoginPage />, { preloadedState: unauthState, route: '/login' });
    const passwordInput = screen.getByLabelText(/password/i);
    expect(passwordInput).toHaveAttribute('type', 'password');

    const toggleBtn = screen.getByTestId('VisibilityIcon').closest('button');
    await user.click(toggleBtn);
    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  test('displays error message when auth has error', () => {
    renderWithProviders(<LoginPage />, {
      preloadedState: { auth: { isAuthenticated: false, user: null, token: null, loading: false, error: 'Invalid credentials' } },
      route: '/login',
    });
    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
  });

  test('shows loading spinner when submitting', () => {
    renderWithProviders(<LoginPage />, {
      preloadedState: { auth: { isAuthenticated: false, user: null, token: null, loading: true, error: null } },
      route: '/login',
    });
    expect(screen.getByRole('button', { name: '' })).toBeDisabled();
  });
});
