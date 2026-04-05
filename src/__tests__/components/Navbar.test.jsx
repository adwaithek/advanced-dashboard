import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../testUtils';
import Navbar from '../../components/layout/Navbar';

describe('Navbar', () => {
  test('renders user avatar initials', () => {
    renderWithProviders(<Navbar onMenuToggle={() => {}} />);
    expect(screen.getByText('TA')).toBeInTheDocument(); // Test Admin
  });

  test('renders notification badge', () => {
    renderWithProviders(<Navbar onMenuToggle={() => {}} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  test('renders theme toggle button', () => {
    renderWithProviders(<Navbar onMenuToggle={() => {}} />);
    expect(screen.getByTestId('DarkModeIcon')).toBeInTheDocument();
  });

  test('opens profile menu on avatar click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar onMenuToggle={() => {}} />);
    await user.click(screen.getByText('TA'));
    expect(screen.getByText('Test Admin')).toBeInTheDocument();
    expect(screen.getByText('admin@company.com')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });
});
