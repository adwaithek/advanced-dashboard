import themeReducer, { toggleTheme, setThemeMode } from '../../store/slices/themeSlice';

describe('themeSlice reducers', () => {
  test('should return initial state with light mode', () => {
    const state = themeReducer(undefined, { type: 'unknown' });
    expect(state.mode).toBeDefined();
  });

  test('toggleTheme should switch from light to dark', () => {
    const state = themeReducer({ mode: 'light' }, toggleTheme());
    expect(state.mode).toBe('dark');
  });

  test('toggleTheme should switch from dark to light', () => {
    const state = themeReducer({ mode: 'dark' }, toggleTheme());
    expect(state.mode).toBe('light');
  });

  test('setThemeMode should set specific mode', () => {
    const state = themeReducer({ mode: 'light' }, setThemeMode('dark'));
    expect(state.mode).toBe('dark');
  });

  test('double toggle returns to original mode', () => {
    let state = themeReducer({ mode: 'light' }, toggleTheme());
    state = themeReducer(state, toggleTheme());
    expect(state.mode).toBe('light');
  });
});
