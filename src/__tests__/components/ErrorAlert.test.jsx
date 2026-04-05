import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ErrorAlert from '../../components/common/ErrorAlert';

describe('ErrorAlert', () => {
  test('renders error message', () => {
    render(<ErrorAlert error="Something went wrong" />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  test('renders default message when error is falsy', () => {
    render(<ErrorAlert />);
    expect(screen.getByText('Something went wrong. Please try again.')).toBeInTheDocument();
  });

  test('shows retry button when onRetry is provided', () => {
    const onRetry = jest.fn();
    render(<ErrorAlert error="Failed" onRetry={onRetry} />);
    const retryBtn = screen.getByText('Retry');
    expect(retryBtn).toBeInTheDocument();
    fireEvent.click(retryBtn);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test('does not show retry button when onRetry is not provided', () => {
    render(<ErrorAlert error="Failed" />);
    expect(screen.queryByText('Retry')).not.toBeInTheDocument();
  });
});
