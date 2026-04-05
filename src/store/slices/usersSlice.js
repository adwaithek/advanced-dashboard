import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import { generateMockUsers } from '../../utils/mockData';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/users', { params });
      return response.data;
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.response?.status === 404) {
        const { page = 1, limit = 10, search = '', role = '', status = '', sortBy = 'name', sortOrder = 'asc' } = params;
        let users = generateMockUsers();

        if (search) {
          const q = search.toLowerCase();
          users = users.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
        }
        if (role) users = users.filter(u => u.role === role);
        if (status) users = users.filter(u => u.status === status);

        users.sort((a, b) => {
          const valA = a[sortBy] || '';
          const valB = b[sortBy] || '';
          const cmp = typeof valA === 'string' ? valA.localeCompare(valB) : valA - valB;
          return sortOrder === 'asc' ? cmp : -cmp;
        });

        const total = users.length;
        const start = (page - 1) * limit;
        const paginated = users.slice(start, start + limit);

        return { users: paginated, total, page, limit, totalPages: Math.ceil(total / limit) };
      }
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch users');
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
    loading: false,
    error: null,
    filters: {
      search: '',
      role: '',
      status: '',
      sortBy: 'name',
      sortOrder: 'asc',
    },
  },
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
    setLimit(state, action) {
      state.limit = action.payload;
      state.page = 1;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.page = 1;
    },
    clearFilters(state) {
      state.filters = { search: '', role: '', status: '', sortBy: 'name', sortOrder: 'asc' };
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.users;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setPage, setLimit, setFilters, clearFilters } = usersSlice.actions;
export default usersSlice.reducer;
