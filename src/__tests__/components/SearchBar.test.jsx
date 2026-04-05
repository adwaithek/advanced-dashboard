import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchBar from '../../components/common/SearchBar';

describe('SearchBar', () => {
  test('renders with placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} placeholder="Search users..." />);
    expect(screen.getByPlaceholderText('Search users...')).toBeInTheDocument();
  });

  test('displays current value', () => {
    render(<SearchBar value="john" onChange={() => {}} />);
    expect(screen.getByDisplayValue('john')).toBeInTheDocument();
  });

  test('calls onChange when typing', () => {
    const onChange = jest.fn();
    render(<SearchBar value="" onChange={onChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
    expect(onChange).toHaveBeenCalledWith('test');
  });

  test('renders with default placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
  });
});
