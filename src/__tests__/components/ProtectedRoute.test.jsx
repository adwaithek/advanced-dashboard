import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderWithProviders } from '../testUtils';
import ProtectedRoute from '../../components/auth/ProtectedRoute';

describe('ProtectedRoute', () => {
  test('renders children when authenticated', () => {
    renderWithProviders(
      <ProtectedRoute><div>Protected Content</div></ProtectedRoute>
    );
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  test('redirects to /login when not authenticated', () => {
    renderWithProviders(
      <ProtectedRoute><div>Protected Content</div></ProtectedRoute>,
      { preloadedState: { auth: { isAuthenticated: false, user: null, token: null, loading: false, error: null } } }
    );
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });

  test('redirects when user role is not allowed', () => {
    renderWithProviders(
      <ProtectedRoute allowedRoles={['admin']}><div>Admin Only</div></ProtectedRoute>,
      { preloadedState: { auth: { isAuthenticated: true, user: { id: 1, name: 'User', email: 'user@test.com', role: 'user' }, token: 'token', loading: false, error: null } } }
    );
    expect(screen.queryByText('Admin Only')).not.toBeInTheDocument();
  });

  test('renders when user role is in allowedRoles', () => {
    renderWithProviders(
      <ProtectedRoute allowedRoles={['admin']}><div>Admin Only</div></ProtectedRoute>,
      { preloadedState: { auth: { isAuthenticated: true, user: { id: 1, name: 'Admin', email: 'admin@test.com', role: 'admin' }, token: 'token', loading: false, error: null } } }
    );
    expect(screen.getByText('Admin Only')).toBeInTheDocument();
  });
});
