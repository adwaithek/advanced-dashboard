import usersReducer, { setPage, setLimit, setFilters, clearFilters } from '../../store/slices/usersSlice';

const initialState = {
  data: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  loading: false,
  error: null,
  filters: { search: '', role: '', status: '', sortBy: 'name', sortOrder: 'asc' },
};

describe('usersSlice reducers', () => {
  test('should return initial state', () => {
    const state = usersReducer(undefined, { type: 'unknown' });
    expect(state).toEqual(initialState);
  });

  test('setPage should update page', () => {
    const state = usersReducer(initialState, setPage(3));
    expect(state.page).toBe(3);
  });

  test('setLimit should update limit and reset page to 1', () => {
    const state = usersReducer({ ...initialState, page: 5 }, setLimit(25));
    expect(state.limit).toBe(25);
    expect(state.page).toBe(1);
  });

  test('setFilters should merge filters and reset page', () => {
    const state = usersReducer({ ...initialState, page: 3 }, setFilters({ search: 'john', role: 'admin' }));
    expect(state.filters.search).toBe('john');
    expect(state.filters.role).toBe('admin');
    expect(state.filters.status).toBe('');
    expect(state.page).toBe(1);
  });

  test('clearFilters should reset all filters and page', () => {
    const modifiedState = {
      ...initialState,
      page: 5,
      filters: { search: 'test', role: 'admin', status: 'active', sortBy: 'email', sortOrder: 'desc' },
    };
    const state = usersReducer(modifiedState, clearFilters());
    expect(state.filters).toEqual({ search: '', role: '', status: '', sortBy: 'name', sortOrder: 'asc' });
    expect(state.page).toBe(1);
  });
});
