import { useEffect, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TablePagination, TableSortLabel, Chip, Avatar,
  FormControl, InputLabel, Select, MenuItem, Stack, Button, IconButton, Tooltip,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import { fetchUsers, setPage, setLimit, setFilters, clearFilters } from '../store/slices/usersSlice';
import useDebounce from '../hooks/useDebounce';
import SearchBar from '../components/common/SearchBar';
import { TableSkeleton } from '../components/common/LoadingSkeleton';
import ErrorAlert from '../components/common/ErrorAlert';

const statusColors = { active: 'success', inactive: 'default', suspended: 'error' };
const roleColors = { admin: 'error', editor: 'warning', user: 'primary', viewer: 'default' };

export default function UsersPage() {
  const dispatch = useDispatch();
  const { data, total, page, limit, loading, error, filters } = useSelector((state) => state.users);
  const [searchInput, setSearchInput] = useState(filters.search);
  const [showFilters, setShowFilters] = useState(false);
  const debouncedSearch = useDebounce(searchInput, 400);

  const loadUsers = useCallback(() => {
    dispatch(fetchUsers({ page, limit, ...filters }));
  }, [dispatch, page, limit, filters]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      dispatch(setFilters({ search: debouncedSearch }));
    }
  }, [debouncedSearch, dispatch, filters.search]);

  const handleSort = (field) => {
    const isAsc = filters.sortBy === field && filters.sortOrder === 'asc';
    dispatch(setFilters({ sortBy: field, sortOrder: isAsc ? 'desc' : 'asc' }));
  };

  const handleClearFilters = () => {
    setSearchInput('');
    dispatch(clearFilters());
  };

  const hasActiveFilters = filters.search || filters.role || filters.status;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4">Users</Typography>
        <Typography variant="body2" color="text.secondary">{total} total users</Typography>
      </Box>

      <Card>
        <CardContent>
          {/* Search & Filter Bar */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }} alignItems="center">
            <SearchBar value={searchInput} onChange={setSearchInput} placeholder="Search users by name or email..." sx={{ flex: 1 }} />
            <Tooltip title="Toggle filters">
              <IconButton onClick={() => setShowFilters(!showFilters)} color={showFilters ? 'primary' : 'default'}>
                <FilterListIcon />
              </IconButton>
            </Tooltip>
            {hasActiveFilters && (
              <Button size="small" startIcon={<ClearIcon />} onClick={handleClearFilters}>
                Clear
              </Button>
            )}
          </Stack>

          {/* Filter Dropdowns */}
          {showFilters && (
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel>Role</InputLabel>
                <Select value={filters.role} label="Role" onChange={(e) => dispatch(setFilters({ role: e.target.value }))}>
                  <MenuItem value="">All Roles</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="editor">Editor</MenuItem>
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="viewer">Viewer</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 140 }}>
                <InputLabel>Status</InputLabel>
                <Select value={filters.status} label="Status" onChange={(e) => dispatch(setFilters({ status: e.target.value }))}>
                  <MenuItem value="">All Statuses</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="suspended">Suspended</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          )}

          {error && <ErrorAlert error={error} onRetry={loadUsers} />}

          {/* Table */}
          {loading ? (
            <TableSkeleton rows={limit} columns={6} />
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <TableSortLabel active={filters.sortBy === 'name'} direction={filters.sortBy === 'name' ? filters.sortOrder : 'asc'} onClick={() => handleSort('name')}>
                        User
                      </TableSortLabel>
                    </TableCell>
                    <TableCell>
                      <TableSortLabel active={filters.sortBy === 'email'} direction={filters.sortBy === 'email' ? filters.sortOrder : 'asc'} onClick={() => handleSort('email')}>
                        Email
                      </TableSortLabel>
                    </TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell>
                      <TableSortLabel active={filters.sortBy === 'joinDate'} direction={filters.sortBy === 'joinDate' ? filters.sortOrder : 'asc'} onClick={() => handleSort('joinDate')}>
                        Joined
                      </TableSortLabel>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                        <Typography color="text.secondary">No users found</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    data.map((user) => (
                      <TableRow key={user.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: 'primary.light' }}>
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </Avatar>
                            <Typography variant="body2" fontWeight={500}>{user.name}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">{user.email}</Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={user.role} size="small" color={roleColors[user.role]} variant="outlined" />
                        </TableCell>
                        <TableCell>
                          <Chip label={user.status} size="small" color={statusColors[user.status]} />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{user.department}</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">{user.joinDate}</Typography>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <TablePagination
            component="div"
            count={total}
            page={page - 1}
            onPageChange={(_, newPage) => dispatch(setPage(newPage + 1))}
            rowsPerPage={limit}
            onRowsPerPageChange={(e) => dispatch(setLimit(parseInt(e.target.value, 10)))}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </CardContent>
      </Card>
    </Box>
  );
}
