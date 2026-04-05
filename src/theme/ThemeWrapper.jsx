import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import buildTheme from './theme';

export default function ThemeWrapper({ children }) {
  const mode = useSelector((state) => state.theme.mode);
  const theme = useMemo(() => buildTheme(mode), [mode]);

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
