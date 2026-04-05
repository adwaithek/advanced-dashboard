import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { CssBaseline } from '@mui/material';
import store from './store/store';
import App from './App.jsx';
import ThemeWrapper from './theme/ThemeWrapper.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeWrapper>
        <CssBaseline />
        <App />
      </ThemeWrapper>
    </Provider>
  </StrictMode>,
);
