import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// MUI theme + baseline
import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';

// Router
import { BrowserRouter } from 'react-router-dom';

// global styles (small)
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
