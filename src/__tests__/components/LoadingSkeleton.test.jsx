import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { TableSkeleton, CardSkeleton, ChartSkeleton } from '../../components/common/LoadingSkeleton';

const theme = createTheme();
const wrap = (ui) => render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

describe('LoadingSkeleton', () => {
  test('TableSkeleton renders correct number of rows', () => {
    const { container } = wrap(<TableSkeleton rows={3} columns={4} />);
    // 1 header skeleton + 3 row stacks
    const stacks = container.querySelectorAll('.MuiStack-root');
    expect(stacks).toHaveLength(3);
  });

  test('CardSkeleton renders correct number of cards', () => {
    const { container } = wrap(<CardSkeleton count={3} />);
    const cards = container.querySelectorAll('.MuiCard-root');
    expect(cards).toHaveLength(3);
  });

  test('ChartSkeleton renders a card with skeletons', () => {
    const { container } = wrap(<ChartSkeleton height={400} />);
    expect(container.querySelector('.MuiCard-root')).toBeInTheDocument();
    const skeletons = container.querySelectorAll('.MuiSkeleton-root');
    expect(skeletons.length).toBeGreaterThanOrEqual(2);
  });
});
