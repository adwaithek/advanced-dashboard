import { renderHook, act } from '@testing-library/react';
import useDebounce from '../../hooks/useDebounce';

jest.useFakeTimers();

describe('useDebounce', () => {
  test('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 500));
    expect(result.current).toBe('hello');
  });

  test('does not update value before delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'hello', delay: 500 } }
    );

    rerender({ value: 'world', delay: 500 });
    expect(result.current).toBe('hello');
  });

  test('updates value after delay', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'hello', delay: 500 } }
    );

    rerender({ value: 'world', delay: 500 });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe('world');
  });

  test('resets timer on rapid changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'a', delay: 400 } }
    );

    rerender({ value: 'ab', delay: 400 });
    act(() => jest.advanceTimersByTime(200));

    rerender({ value: 'abc', delay: 400 });
    act(() => jest.advanceTimersByTime(200));

    // Still hasn't settled — only 200ms since last change
    expect(result.current).toBe('a');

    act(() => jest.advanceTimersByTime(200));
    // Now 400ms since last change
    expect(result.current).toBe('abc');
  });

  test('uses default delay of 400ms', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value),
      { initialProps: { value: 'initial' } }
    );

    rerender({ value: 'updated' });

    act(() => jest.advanceTimersByTime(399));
    expect(result.current).toBe('initial');

    act(() => jest.advanceTimersByTime(1));
    expect(result.current).toBe('updated');
  });
});
