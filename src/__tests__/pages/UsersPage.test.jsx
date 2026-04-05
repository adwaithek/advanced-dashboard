import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../testUtils';
import UsersPage from '../../pages/UsersPage';

const mockUsers = [
  { id: 1, name: 'John Smith', email: 'john@company.com', role: 'admin', status: 'active', department: 'Engineering', joinDate: '2023-01-15' },
  { id: 2, name: 'Jane Doe', email: 'jane@company.com', role: 'user', status: 'inactive', department: 'Marketing', joinDate: '2023-03-22' },
  { id: 3, name: 'Bob Wilson', email: 'bob@company.com', role: 'editor', status: 'suspended', department: 'Sales', joinDate: '2024-06-10' },
];

const usersState = {
  users: {
    data: mockUsers,
    total: 3,
    page: 1,
    limit: 10,
    totalPages: 1,
    loading: false,
    error: null,
    filters: { search: '', role: '', status: '', sortBy: 'name', sortOrder: 'asc' },
  },
};

describe('UsersPage', () => {
  test('renders page title and total count', () => {
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('3 total users')).toBeInTheDocument();
  });

  test('renders user table with data', () => {
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    expect(screen.getByText('John Smith')).toBeInTheDocument();
    expect(screen.getByText('jane@company.com')).toBeInTheDocument();
    expect(screen.getByText('Bob Wilson')).toBeInTheDocument();
  });

  test('renders table headers', () => {
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    expect(screen.getByText('User')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Role')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Department')).toBeInTheDocument();
    expect(screen.getByText('Joined')).toBeInTheDocument();
  });

  test('renders role and status chips', () => {
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    expect(screen.getByText('admin')).toBeInTheDocument();
    expect(screen.getByText('active')).toBeInTheDocument();
    expect(screen.getByText('inactive')).toBeInTheDocument();
    expect(screen.getByText('suspended')).toBeInTheDocument();
  });

  test('renders search bar', () => {
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    expect(screen.getByPlaceholderText('Search users by name or email...')).toBeInTheDocument();
  });

  test('search input updates on typing', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    const searchInput = screen.getByPlaceholderText('Search users by name or email...');
    await user.type(searchInput, 'john');
    expect(searchInput).toHaveValue('john');
  });

  test('shows no users message when data is empty', () => {
    renderWithProviders(<UsersPage />, {
      preloadedState: {
        users: { ...usersState.users, data: [], total: 0, totalPages: 0 },
      },
    });
    expect(screen.getByText('No users found')).toBeInTheDocument();
  });

  test('shows loading skeleton when loading', () => {
    const { container } = renderWithProviders(<UsersPage />, {
      preloadedState: {
        users: { ...usersState.users, loading: true },
      },
    });
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  test('shows error alert on error', () => {
    renderWithProviders(<UsersPage />, {
      preloadedState: {
        users: { ...usersState.users, error: 'Failed to fetch users' },
      },
    });
    expect(screen.getByText('Failed to fetch users')).toBeInTheDocument();
  });

  test('renders pagination', () => {
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    expect(screen.getByText('1–3 of 3')).toBeInTheDocument();
  });

  test('toggles filter panel on icon click', async () => {
    const user = userEvent.setup();
    renderWithProviders(<UsersPage />, { preloadedState: usersState });
    const filterBtn = screen.getByTestId('FilterListIcon').closest('button');
    await user.click(filterBtn);
    expect(screen.getByLabelText('Role')).toBeInTheDocument();
    expect(screen.getByLabelText('Status')).toBeInTheDocument();
  });
});
